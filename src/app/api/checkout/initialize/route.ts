/**
 * Checkout Initialization Endpoint (POST /api/checkout/initialize).
 *
 * 1. Requires authenticated customer session.
 * 2. Validates address, delivery option, and cart items server-side via Zod.
 * 3. Re-fetches live prices and stock from Supabase Postgres (never trusts client amounts).
 * 4. Stores a server-side `pending_checkouts` snapshot (order is NOT created yet).
 * 5. Initializes a Paystack NGN TEST-mode transaction and returns authorizationUrl.
 */

import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getPublicEnv, isSupabaseServiceConfigured } from "@/config/env";
import { calculateShippingNgn } from "@/config/shipping";
import { authGuard } from "@/lib/auth";
import {
  createSupabaseServiceClient,
  supabaseUserRepository,
} from "@/lib/db";
import { getPaymentGateway } from "@/lib/payments";
import { checkoutInitSchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json(
      {
        error:
          "Supabase keys (including SUPABASE_SERVICE_ROLE_KEY) must be configured in .env.local before checkout.",
      },
      { status: 503 }
    );
  }

  try {
    const session = await authGuard.requireCustomer();
    const rawBody = (await request.json()) as unknown;
    const parsed = checkoutInitSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Please review your checkout details.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { deliveryMethod, shippingAddress, saveAddress, items } = parsed.data;
    const serviceDb = createSupabaseServiceClient();

    // Load live variants and products directly from Postgres
    const variantIds = items.map((i) => i.variantId);
    const { data: variantRows, error: variantError } = await serviceDb
      .from("product_variants")
      .select(
        `
        id, product_id, size, color, stock, price_override_ngn,
        products ( id, slug, title, price_ngn, images, is_hidden )
      `
      )
      .in("id", variantIds);

    if (variantError) {
      return NextResponse.json(
        { error: "Unable to verify live inventory." },
        { status: 500 }
      );
    }

    type LiveVariantRow = {
      id: string;
      product_id: string;
      size: string;
      color: string;
      stock: number;
      price_override_ngn: number | null;
      products:
        | {
            id: string;
            slug: string;
            title: string;
            price_ngn: number;
            images: { url: string }[] | null;
            is_hidden: boolean;
          }
        | null;
    };

    const variantMap = new Map<string, LiveVariantRow>();
    for (const row of (variantRows ?? []) as unknown as LiveVariantRow[]) {
      variantMap.set(row.id, row);
    }

    const verifiedItems: Array<{
      productId: string;
      variantId: string;
      title: string;
      size: string;
      color: string;
      imageUrl: string;
      unitPriceNgn: number;
      quantity: number;
    }> = [];

    let subtotalNgn = 0;

    for (const reqItem of items) {
      const live = variantMap.get(reqItem.variantId);
      if (!live || !live.products || live.products.is_hidden) {
        return NextResponse.json(
          { error: "One or more items in your bag are no longer available." },
          { status: 409 }
        );
      }
      if (live.stock < reqItem.quantity) {
        return NextResponse.json(
          {
            error: `Only ${live.stock} left for ${live.products.title} (${live.size} / ${live.color}).`,
          },
          { status: 409 }
        );
      }

      const unitPriceNgn = live.price_override_ngn ?? live.products.price_ngn;
      subtotalNgn += unitPriceNgn * reqItem.quantity;

      verifiedItems.push({
        productId: live.product_id,
        variantId: live.id,
        title: live.products.title,
        size: live.size,
        color: live.color,
        imageUrl: live.products.images?.[0]?.url ?? "",
        unitPriceNgn,
        quantity: reqItem.quantity,
      });
    }

    const shippingNgn = calculateShippingNgn(deliveryMethod, subtotalNgn);
    const totalNgn = subtotalNgn + shippingNgn;

    if (saveAddress) {
      await supabaseUserRepository.createAddress(session.userId, {
        label: "Checkout Address",
        fullName: shippingAddress.fullName,
        phone: shippingAddress.phone,
        line1: shippingAddress.line1,
        line2: shippingAddress.line2 || undefined,
        city: shippingAddress.city,
        state: shippingAddress.state,
        country: shippingAddress.country,
        postalCode: shippingAddress.postalCode || undefined,
        isDefault: false,
      });
    }

    const reference = `AFR-${Date.now()}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;

    const { error: pendingError } = await serviceDb
      .from("pending_checkouts")
      .insert({
        reference,
        user_id: session.userId,
        email: session.email,
        delivery_method: deliveryMethod,
        subtotal_ngn: subtotalNgn,
        shipping_ngn: shippingNgn,
        total_ngn: totalNgn,
        shipping_address: shippingAddress,
        items: verifiedItems,
        status: "pending",
      });

    if (pendingError) {
      return NextResponse.json(
        { error: "Failed to create checkout session." },
        { status: 500 }
      );
    }

    const { siteUrl } = getPublicEnv();
    const callbackUrl = `${siteUrl}/api/payments/paystack/callback`;
    const payment = await getPaymentGateway().initializeTransaction({
      email: session.email,
      amountNgn: totalNgn,
      reference,
      callbackUrl,
      metadata: {
        userId: session.userId,
        deliveryMethod,
        itemCount: verifiedItems.length,
      },
    });

    return NextResponse.json({
      authorizationUrl: payment.authorizationUrl,
      reference: payment.reference,
      mode: payment.mode,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Could not initialize checkout.";
    const status = message.startsWith("AUTH_REQUIRED") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
