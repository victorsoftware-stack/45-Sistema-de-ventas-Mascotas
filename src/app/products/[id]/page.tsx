"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShoppingCart, Check } from "lucide-react";
import { INITIAL_PRODUCTS } from "@/db/seed-data";
import { formatCurrency } from "@/lib/i18n";
import { calculateLineTotalCents } from "@/lib/pricing";
import { useApp } from "@/components/AppProvider";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { t, locale, addToCart } = useApp();
  const product = INITIAL_PRODUCTS.find((p) => p.id === id);

  const [variantId, setVariantId] = useState(product?.variants[0]?.id ?? "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    notFound();
  }

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const lineTotal = calculateLineTotalCents(variant.priceCents, qty);

  const handleAdd = () => {
    addToCart({
      key: `prod:${product.id}:${variant.id}`,
      itemType: "product",
      referenceId: product.id,
      variantId: variant.id,
      title: `${locale === "es" ? product.nameEs : product.nameEn} (${
        locale === "es" ? variant.labelEs : variant.labelEn
      })`,
      unitPriceCents: variant.priceCents,
      quantity: qty,
      imageUrl: product.imageUrl,
      isBulk: product.isBulk,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="space-y-6">
      <Link
        href="/catalog?tab=products"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:underline dark:text-teal-400"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.nav.catalog}
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-teal-900/10 bg-white shadow-sm dark:border-teal-300/15 dark:bg-slate-900">
          <img
            src={product.imageUrl}
            alt={locale === "es" ? product.nameEs : product.nameEn}
            className="h-96 w-full object-cover"
          />
        </div>

        <div className="space-y-5 rounded-3xl border border-teal-900/10 bg-white p-6 shadow-sm sm:p-8 dark:border-teal-300/15 dark:bg-slate-900">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
            {t.categories[product.category]} · {variant.sku}
          </p>
          <h1 className="text-3xl font-extrabold">
            {locale === "es" ? product.nameEs : product.nameEn}
          </h1>
          <p className="text-sm text-slate-700 dark:text-slate-300">
            {locale === "es" ? product.descriptionEs : product.descriptionEn}
          </p>

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase text-slate-500">
              {locale === "es" ? "Presentación / Variante" : "Variant / Size"}
            </label>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVariantId(v.id)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    v.id === variant.id
                      ? "border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950"
                      : "border-teal-900/15 hover:bg-teal-50 dark:border-teal-300/20 dark:hover:bg-teal-950"
                  }`}
                >
                  {locale === "es" ? v.labelEs : v.labelEn}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="text-sm font-semibold">
              {product.isBulk ? t.common.bulkLabel : locale === "es" ? "Cantidad" : "Quantity"}
            </label>
            <input
              type="number"
              min={product.isBulk ? 0.25 : 1}
              step={product.isBulk ? 0.25 : 1}
              max={variant.stock}
              value={qty}
              onChange={(e) => setQty(Math.max(product.isBulk ? 0.25 : 1, Number(e.target.value)))}
              className="w-28 rounded-xl border border-teal-900/15 bg-white px-3 py-2 text-sm font-semibold dark:border-teal-300/20 dark:bg-slate-800"
            />
            <span className="text-xs text-slate-500">
              {t.common.stock}: {variant.stock}
            </span>
          </div>

          <p className="text-2xl font-extrabold text-teal-700 dark:text-teal-400">
            {formatCurrency(lineTotal, locale)}
          </p>

          {variant.batchCode && (
            <p className="text-xs text-slate-500">
              {locale === "es" ? "Lote" : "Batch"}: {variant.batchCode} ·{" "}
              {locale === "es" ? "Vence" : "Expires"}: {variant.expiresAt}
            </p>
          )}

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
          >
            {added ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
            {added ? (locale === "es" ? "Agregado" : "Added") : t.common.addToCart}
          </button>
        </div>
      </div>
    </div>
  );
}
