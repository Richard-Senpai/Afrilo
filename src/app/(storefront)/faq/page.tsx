/**
 * FAQ Page (/faq) — Grouped accessible accordions covering sizing, African
 * textile care, Paystack NGN checkout, and shipping.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { Container, buttonClasses } from "@/components/ui";
import { Accordion } from "@/components/editorial/Accordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about Afrilo inclusive sizing (XS–4XL & Youth), adire/mudcloth/batik care, Paystack payments, and shipping.",
};

const FAQ_SECTIONS = [
  {
    heading: "Sizing & All-Ages Fit",
    items: [
      {
        id: "sizing-range",
        title: "What sizes does Afrilo carry?",
        content:
          "Adult pieces are individually graded from XS to 4XL, and our Youth & Family collection covers ages 4–6Y, 7–9Y, 10–12Y, and 13–15Y. Every product page includes our interactive cm/inch Size Guide.",
      },
      {
        id: "sizing-between",
        title: "I am between two sizes—what should I pick?",
        content:
          "Most Afrilo silhouettes are cut with graceful architectural ease. Choose your usual size for a tailored line or size up for a more fluid editorial drape. Free exchanges are available within 14 days.",
      },
    ],
  },
  {
    heading: "Textiles & Garment Care",
    items: [
      {
        id: "care-adire",
        title: "How should I care for hand-dyed adire and wax-resist batik?",
        content:
          "Because authentic adire and batik use rich artisan dye baths, we recommend specialist dry cleaning for silk pieces and cold separate hand washing inside out for cottons. Always line dry in shade to keep the burgundy and blush pigments luminous.",
      },
      {
        id: "care-unique",
        title: "Will my piece look identical to the photo?",
        content:
          "Every piece follows the exact silhouette and colour story shown, while hand-tying, waxing, and narrow-strip weaving create subtle, one-of-a-kind surface markings unique to your garment.",
      },
    ],
  },
  {
    heading: "Orders & Payments",
    items: [
      {
        id: "pay-methods",
        title: "How do I pay for my Afrilo order?",
        content:
          "All orders are priced in Nigerian Naira (₦ NGN) and processed securely via Paystack (debit/credit cards, bank transfer, USSD, and mobile wallets). You can browse and build your bag as a guest; an Afrilo account is created or signed into at checkout so you can track every order.",
      },
      {
        id: "pay-guest",
        title: "Will I lose my bag or wishlist when I sign in at checkout?",
        content:
          "Never. Your guest shopping bag and saved wishlist stay intact and merge smoothly into your account the moment you sign in.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="py-12 lg:py-20">
      <Container size="narrow">
        <header className="mb-12 border-b border-[var(--border-subtle)] pb-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-rose">
            Client Care
          </p>
          <h1 className="mt-2 font-heading text-4xl font-extrabold text-burgundy sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-sm text-black/70 sm:text-base">
            Everything you need to know about our textiles, inclusive sizing,
            Paystack checkout, and delivery.
          </p>
        </header>

        <div className="flex flex-col gap-12">
          {FAQ_SECTIONS.map((section) => (
            <section key={section.heading} className="flex flex-col gap-4">
              <h2 className="font-heading text-xl font-bold text-burgundy">
                {section.heading}
              </h2>
              <Accordion
                items={section.items}
                defaultOpenId={section.items[0]?.id}
              />
            </section>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-card)] bg-blush p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-heading text-xl font-bold text-burgundy">
              Still have a question?
            </h2>
            <p className="mt-1 text-sm text-black/75">
              Our Lagos atelier responds to every inquiry within one business day.
            </p>
          </div>
          <Link
            href="/contact"
            className={buttonClasses({ variant: "primary", className: "whitespace-nowrap" })}
          >
            Contact Atelier
          </Link>
        </div>
      </Container>
    </div>
  );
}
