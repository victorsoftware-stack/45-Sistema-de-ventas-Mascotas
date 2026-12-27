import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email().max(180),
  password: z.string().min(6).max(128),
});

export const orderItemInputSchema = z.object({
  itemType: z.enum(["pet", "product"]),
  referenceId: z.string().min(1).max(120),
  variantId: z.string().max(120).optional(),
  quantity: z.number().positive().max(100),
});

export const createOrderSchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  customerEmail: z.string().trim().email().max(180),
  fulfillment: z.enum(["pickup", "delivery"]),
  paymentMethod: z.enum(["cash", "transfer_qr", "card_sim"]),
  couponCode: z.string().trim().max(40).optional(),
  notes: z.string().trim().max(500).optional(),
  source: z.enum(["web", "pos"]).default("web"),
  items: z.array(orderItemInputSchema).min(1).max(50),
});

/**
 * Strip potential HTML/script characters from user-supplied free text notes.
 */
export function sanitizeText(input: string | undefined): string {
  if (!input) return "";
  return input.replace(/[<>]/g, "").trim().slice(0, 500);
}

/**
 * Magic-bytes validation for image uploads.
 * Allows strictly JPEG, PNG, and WebP. Rejects SVG and executables to prevent Stored XSS.
 */
export function validateImageMagicBytes(buffer: Uint8Array): "jpeg" | "png" | "webp" | null {
  if (buffer.length < 12) return null;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "jpeg";
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return "png";
  }
  // WebP: RIFF....WEBP
  const riff = String.fromCharCode(buffer[0], buffer[1], buffer[2], buffer[3]);
  const webp = String.fromCharCode(buffer[8], buffer[9], buffer[10], buffer[11]);
  if (riff === "RIFF" && webp === "WEBP") {
    return "webp";
  }
  return null;
}

const rateBucket = new Map<string, { count: number; resetAt: number }>();

/**
 * Simple sliding-window rate limiter for API routes.
 */
export function checkRateLimit(key: string, maxRequests = 30, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = rateBucket.get(key);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}
