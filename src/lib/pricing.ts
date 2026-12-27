import type { CouponItem } from "@/db/seed-data";

export const TAX_RATE = 0.19;
export const FLAT_SHIPPING_CENTS = 15000;
export const FREE_SHIPPING_THRESHOLD_CENTS = 200000;

export interface PricedLine {
  unitPriceCents: number;
  quantity: number;
  lineTotalCents: number;
}

export function calculateLineTotalCents(unitPriceCents: number, quantity: number): number {
  if (unitPriceCents < 0 || quantity <= 0 || !Number.isFinite(quantity)) {
    throw new Error("Invalid price or quantity");
  }
  return Math.round(unitPriceCents * quantity);
}

export function calculateOrderTotals(params: {
  lines: PricedLine[];
  hasLivePet: boolean;
  fulfillment: "pickup" | "delivery";
  coupon?: CouponItem | null;
}) {
  const subtotalCents = params.lines.reduce((acc, line) => acc + line.lineTotalCents, 0);

  let discountCents = 0;
  if (params.coupon && params.coupon.active && subtotalCents >= params.coupon.minSubtotalCents) {
    if (params.coupon.discountPercent) {
      discountCents = Math.round(subtotalCents * (params.coupon.discountPercent / 100));
    } else if (params.coupon.discountCents) {
      discountCents = params.coupon.discountCents;
    }
    discountCents = Math.min(discountCents, subtotalCents);
  }

  const effectiveFulfillment = params.hasLivePet ? "pickup" : params.fulfillment;
  const taxableBase = subtotalCents - discountCents;
  const taxCents = Math.round(taxableBase * TAX_RATE);
  const shippingCents =
    effectiveFulfillment === "delivery" && taxableBase < FREE_SHIPPING_THRESHOLD_CENTS
      ? FLAT_SHIPPING_CENTS
      : 0;
  const totalCents = taxableBase + taxCents + shippingCents;

  return {
    effectiveFulfillment,
    subtotalCents,
    discountCents,
    taxCents,
    shippingCents,
    totalCents,
  };
}
