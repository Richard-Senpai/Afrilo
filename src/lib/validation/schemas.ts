/**
 * Server-side & shared Zod validation schemas for Auth, Profile, Addresses,
 * Cart/Wishlist merge, and Checkout.
 */

import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const signupSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(100, "Name is too long."),
  email: z.string().trim().email("Enter a valid email address."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128, "Password is too long."),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(128),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const profileUpdateSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(100),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .optional()
    .or(z.literal("")),
});

export const addressSchema = z.object({
  label: z.string().trim().min(1, "Label is required.").max(40).default("Home"),
  fullName: z.string().trim().min(2, "Recipient name is required.").max(100),
  phone: z.string().trim().min(7, "Valid phone number is required.").max(30),
  line1: z.string().trim().min(4, "Street address is required.").max(200),
  line2: z.string().trim().max(200).optional().or(z.literal("")),
  city: z.string().trim().min(2, "City is required.").max(80),
  state: z.string().trim().min(2, "State is required.").max(80),
  country: z.string().trim().min(2).max(80).default("Nigeria"),
  postalCode: z.string().trim().max(20).optional().or(z.literal("")),
  isDefault: z.boolean().optional().default(false),
});

export const checkoutItemSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().min(1),
  slug: z.string().min(1),
  size: z.string().min(1),
  color: z.string().min(1),
  quantity: z.number().int().min(1).max(20),
});

export const checkoutInitSchema = z.object({
  deliveryMethod: z.enum(["lagos", "nationwide", "international"]),
  shippingAddress: addressSchema.omit({ label: true, isDefault: true }),
  saveAddress: z.boolean().optional().default(false),
  items: z.array(checkoutItemSchema).min(1, "Your bag is empty.").max(50),
});

export const cartMergeSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        variantId: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .max(50),
});

export const wishlistMergeSchema = z.object({
  productIds: z.array(z.string().min(1)).max(100),
});
