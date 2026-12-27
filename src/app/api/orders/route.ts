import { NextRequest, NextResponse } from "next/server";
import { memoryStore, type StoredOrder } from "@/lib/store";
import { checkRateLimit, createOrderSchema, sanitizeText } from "@/lib/security";
import { calculateLineTotalCents, calculateOrderTotals } from "@/lib/pricing";

export async function GET() {
  return NextResponse.json({ orders: memoryStore.getOrders() });
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (!checkRateLimit(`orders:${ip}`, 20, 60_000)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = createOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const pets = memoryStore.getPets();
  const products = memoryStore.getProducts();
  const coupons = memoryStore.getCoupons();

  const resolvedItems: StoredOrder["items"] = [];
  let hasLivePet = false;

  for (const item of data.items) {
    if (item.itemType === "pet") {
      const pet = pets.find((p) => p.id === item.referenceId);
      if (!pet) {
        return NextResponse.json({ error: `Pet not found: ${item.referenceId}` }, { status: 404 });
      }
      if (pet.status !== "available") {
        return NextResponse.json(
          { error: `Pet ${pet.name} is not available (${pet.status})` },
          { status: 409 }
        );
      }
      hasLivePet = true;
      resolvedItems.push({
        itemType: "pet",
        referenceId: pet.id,
        titleSnapshot: `${pet.name} (${pet.breed})`,
        unitPriceCents: pet.priceCents,
        quantity: 1,
        lineTotalCents: pet.priceCents,
      });
    } else {
      const product = products.find((p) => p.id === item.referenceId);
      if (!product) {
        return NextResponse.json(
          { error: `Product not found: ${item.referenceId}` },
          { status: 404 }
        );
      }
      const variant =
        product.variants.find((v) => v.id === item.variantId) ?? product.variants[0];
      if (!variant) {
        return NextResponse.json({ error: "Variant not found" }, { status: 404 });
      }
      if (variant.stock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${variant.sku}` },
          { status: 409 }
        );
      }
      const lineTotalCents = calculateLineTotalCents(variant.priceCents, item.quantity);
      resolvedItems.push({
        itemType: "product",
        referenceId: variant.id,
        titleSnapshot: `${product.nameEs} - ${variant.labelEs}`,
        unitPriceCents: variant.priceCents,
        quantity: item.quantity,
        lineTotalCents,
      });
    }
  }

  const coupon = data.couponCode
    ? coupons.find((c) => c.code.toUpperCase() === data.couponCode!.toUpperCase() && c.active)
    : undefined;

  const totals = calculateOrderTotals({
    lines: resolvedItems,
    hasLivePet,
    fulfillment: data.fulfillment,
    coupon,
  });

  // Apply stock and pet reservation updates atomically
  for (const item of data.items) {
    if (item.itemType === "pet") {
      const pet = pets.find((p) => p.id === item.referenceId);
      if (pet) pet.status = "reserved";
    } else {
      const product = products.find((p) => p.id === item.referenceId);
      const variant =
        product?.variants.find((v) => v.id === item.variantId) ?? product?.variants[0];
      if (variant) variant.stock = Math.max(0, Number((variant.stock - item.quantity).toFixed(3)));
    }
  }

  const order: StoredOrder = {
    id: crypto.randomUUID(),
    orderNumber: `HV-${Date.now().toString().slice(-6)}`,
    customerName: sanitizeText(data.customerName),
    customerEmail: data.customerEmail,
    status: hasLivePet ? "reserved" : data.source === "pos" ? "delivered" : "confirmed",
    fulfillment: totals.effectiveFulfillment,
    paymentMethod: data.paymentMethod,
    subtotalCents: totals.subtotalCents,
    discountCents: totals.discountCents,
    taxCents: totals.taxCents,
    shippingCents: totals.shippingCents,
    totalCents: totals.totalCents,
    couponCode: coupon?.code,
    notes: sanitizeText(data.notes),
    source: data.source,
    items: resolvedItems,
    createdAt: new Date().toISOString(),
  };

  memoryStore.getOrders().unshift(order);

  return NextResponse.json({ order }, { status: 201 });
}
