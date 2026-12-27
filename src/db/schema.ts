import {
  pgTable,
  uuid,
  varchar,
  text,
  integer,
  numeric,
  boolean,
  timestamp,
  pgEnum,
  index,
} from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", [
  "admin",
  "cashier",
  "vet",
  "customer",
]);

export const petStatusEnum = pgEnum("pet_status", [
  "available",
  "reserved",
  "delivered",
]);

export const petSexEnum = pgEnum("pet_sex", ["male", "female"]);

export const orderStatusEnum = pgEnum("order_status", [
  "received",
  "reserved",
  "confirmed",
  "preparing",
  "ready_for_pickup",
  "shipped",
  "delivered",
  "cancelled",
]);

export const paymentMethodEnum = pgEnum("payment_method", [
  "cash",
  "transfer_qr",
  "card_sim",
]);

export const users = pgTable(
  "users",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 120 }).notNull(),
    email: varchar("email", { length: 180 }).notNull().unique(),
    passwordHash: text("password_hash").notNull(),
    role: userRoleEnum("role").notNull().default("customer"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("users_email_idx").on(t.email)]
);

export const species = pgTable("species", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: varchar("slug", { length: 60 }).notNull().unique(),
  nameEs: varchar("name_es", { length: 80 }).notNull(),
  nameEn: varchar("name_en", { length: 80 }).notNull(),
  icon: varchar("icon", { length: 32 }).notNull().default("paw"),
});

export const categories = pgTable("categories", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: varchar("slug", { length: 60 }).notNull().unique(),
  nameEs: varchar("name_es", { length: 100 }).notNull(),
  nameEn: varchar("name_en", { length: 100 }).notNull(),
});

export const pets = pgTable(
  "pets",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    code: varchar("code", { length: 40 }).notNull().unique(),
    microchip: varchar("microchip", { length: 64 }).unique(),
    name: varchar("name", { length: 100 }).notNull(),
    speciesId: uuid("species_id")
      .notNull()
      .references(() => species.id),
    breed: varchar("breed", { length: 100 }).notNull(),
    birthDate: varchar("birth_date", { length: 20 }).notNull(),
    sex: petSexEnum("sex").notNull(),
    priceCents: integer("price_cents").notNull(),
    status: petStatusEnum("status").notNull().default("available"),
    vaccinated: boolean("vaccinated").notNull().default(true),
    dewormed: boolean("dewormed").notNull().default(true),
    sterilized: boolean("sterilized").notNull().default(false),
    descriptionEs: text("description_es").notNull(),
    descriptionEn: text("description_en").notNull(),
    imageUrl: text("image_url").notNull(),
    vetApproved: boolean("vet_approved").notNull().default(false),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [
    index("pets_species_idx").on(t.speciesId),
    index("pets_status_idx").on(t.status),
    index("pets_breed_idx").on(t.breed),
  ]
);

export const petHealthRecords = pgTable("pet_health_records", {
  id: uuid("id").defaultRandom().primaryKey(),
  petId: uuid("pet_id")
    .notNull()
    .references(() => pets.id, { onDelete: "cascade" }),
  recordType: varchar("record_type", { length: 40 }).notNull(),
  titleEs: varchar("title_es", { length: 160 }).notNull(),
  titleEn: varchar("title_en", { length: 160 }).notNull(),
  date: varchar("date", { length: 20 }).notNull(),
  vetName: varchar("vet_name", { length: 120 }).notNull(),
  notes: text("notes"),
});

export const products = pgTable(
  "products",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: varchar("slug", { length: 120 }).notNull().unique(),
    nameEs: varchar("name_es", { length: 160 }).notNull(),
    nameEn: varchar("name_en", { length: 160 }).notNull(),
    descriptionEs: text("description_es").notNull(),
    descriptionEn: text("description_en").notNull(),
    speciesId: uuid("species_id")
      .notNull()
      .references(() => species.id),
    categoryId: uuid("category_id")
      .notNull()
      .references(() => categories.id),
    isBulk: boolean("is_bulk").notNull().default(false),
    isKit: boolean("is_kit").notNull().default(false),
    lifeStage: varchar("life_stage", { length: 40 }).notNull().default("all"),
    imageUrl: text("image_url").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [
    index("products_species_idx").on(t.speciesId),
    index("products_category_idx").on(t.categoryId),
  ]
);

export const productVariants = pgTable(
  "product_variants",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    sku: varchar("sku", { length: 64 }).notNull().unique(),
    labelEs: varchar("label_es", { length: 100 }).notNull(),
    labelEn: varchar("label_en", { length: 100 }).notNull(),
    priceCents: integer("price_cents").notNull(),
    stock: integer("stock").notNull().default(0),
    minStock: integer("min_stock").notNull().default(5),
    batchCode: varchar("batch_code", { length: 40 }),
    expiresAt: varchar("expires_at", { length: 20 }),
  },
  (t) => [index("variants_sku_idx").on(t.sku)]
);

export const coupons = pgTable("coupons", {
  id: uuid("id").defaultRandom().primaryKey(),
  code: varchar("code", { length: 40 }).notNull().unique(),
  discountPercent: numeric("discount_percent", { precision: 5, scale: 2 }),
  discountCents: integer("discount_cents"),
  minSubtotalCents: integer("min_subtotal_cents").notNull().default(0),
  active: boolean("active").notNull().default(true),
});

export const orders = pgTable("orders", {
  id: uuid("id").defaultRandom().primaryKey(),
  orderNumber: varchar("order_number", { length: 40 }).notNull().unique(),
  userId: uuid("user_id").references(() => users.id),
  customerName: varchar("customer_name", { length: 120 }).notNull(),
  customerEmail: varchar("customer_email", { length: 180 }).notNull(),
  status: orderStatusEnum("status").notNull().default("received"),
  fulfillment: varchar("fulfillment", { length: 30 }).notNull().default("pickup"),
  paymentMethod: paymentMethodEnum("payment_method").notNull().default("cash"),
  subtotalCents: integer("subtotal_cents").notNull(),
  discountCents: integer("discount_cents").notNull().default(0),
  taxCents: integer("tax_cents").notNull().default(0),
  shippingCents: integer("shipping_cents").notNull().default(0),
  totalCents: integer("total_cents").notNull(),
  couponCode: varchar("coupon_code", { length: 40 }),
  notes: text("notes"),
  source: varchar("source", { length: 20 }).notNull().default("web"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orderItems = pgTable("order_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  orderId: uuid("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  itemType: varchar("item_type", { length: 20 }).notNull(),
  referenceId: varchar("reference_id", { length: 120 }).notNull(),
  titleSnapshot: varchar("title_snapshot", { length: 200 }).notNull(),
  unitPriceCents: integer("unit_price_cents").notNull(),
  quantity: numeric("quantity", { precision: 10, scale: 3 }).notNull(),
  lineTotalCents: integer("line_total_cents").notNull(),
});

export const cashSessions = pgTable("cash_sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  openedBy: uuid("opened_by").references(() => users.id),
  openingAmountCents: integer("opening_amount_cents").notNull(),
  closingAmountCents: integer("closing_amount_cents"),
  salesTotalCents: integer("sales_total_cents").notNull().default(0),
  status: varchar("status", { length: 20 }).notNull().default("open"),
  openedAt: timestamp("opened_at").defaultNow().notNull(),
  closedAt: timestamp("closed_at"),
});
