import {
  INITIAL_COUPONS,
  INITIAL_PETS,
  INITIAL_PRODUCTS,
  type CouponItem,
  type PetItem,
  type ProductItem,
} from "@/db/seed-data";

export interface StoredOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  status: string;
  fulfillment: "pickup" | "delivery";
  paymentMethod: "cash" | "transfer_qr" | "card_sim";
  subtotalCents: number;
  discountCents: number;
  taxCents: number;
  shippingCents: number;
  totalCents: number;
  couponCode?: string;
  notes?: string;
  source: "web" | "pos";
  items: {
    itemType: "pet" | "product";
    referenceId: string;
    titleSnapshot: string;
    unitPriceCents: number;
    quantity: number;
    lineTotalCents: number;
  }[];
  createdAt: string;
}

const g = globalThis as unknown as {
  __hvPets?: PetItem[];
  __hvProducts?: ProductItem[];
  __hvCoupons?: CouponItem[];
  __hvOrders?: StoredOrder[];
};

if (!g.__hvPets) {
  g.__hvPets = structuredClone(INITIAL_PETS);
}
if (!g.__hvProducts) {
  g.__hvProducts = structuredClone(INITIAL_PRODUCTS);
}
if (!g.__hvCoupons) {
  g.__hvCoupons = structuredClone(INITIAL_COUPONS);
}
if (!g.__hvOrders) {
  g.__hvOrders = [];
}

export const memoryStore = {
  getPets: () => g.__hvPets!,
  getProducts: () => g.__hvProducts!,
  getCoupons: () => g.__hvCoupons!,
  getOrders: () => g.__hvOrders!,
};
