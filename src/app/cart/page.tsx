"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2, CheckCircle2 } from "lucide-react";
import { INITIAL_COUPONS } from "@/db/seed-data";
import { formatCurrency } from "@/lib/i18n";
import { calculateLineTotalCents, calculateOrderTotals } from "@/lib/pricing";
import { useApp } from "@/components/AppProvider";

export default function CartPage() {
  const { t, locale, cart, updateQty, removeFromCart, clearCart } = useApp();
  const [couponInput, setCouponInput] = useState("");
  const [fulfillment, setFulfillment] = useState<"pickup" | "delivery">("pickup");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "transfer_qr" | "card_sim">("cash");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [resultOrder, setResultOrder] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const hasLivePet = cart.some((i) => i.itemType === "pet");
  const coupon = INITIAL_COUPONS.find(
    (c) => c.code.toUpperCase() === couponInput.trim().toUpperCase() && c.active
  );

  const totals = calculateOrderTotals({
    lines: cart.map((i) => ({
      unitPriceCents: i.unitPriceCents,
      quantity: i.quantity,
      lineTotalCents: calculateLineTotalCents(i.unitPriceCents, i.quantity),
    })),
    hasLivePet,
    fulfillment,
    coupon,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          fulfillment: totals.effectiveFulfillment,
          paymentMethod,
          couponCode: coupon?.code,
          notes,
          source: "web",
          items: cart.map((i) => ({
            itemType: i.itemType,
            referenceId: i.referenceId,
            variantId: i.variantId,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Error");
      } else {
        setResultOrder(data.order.orderNumber);
        clearCart();
      }
    } catch {
      setErrorMsg("Network error");
    } finally {
      setSubmitting(false);
    }
  };

  if (resultOrder) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-emerald-500/30 bg-white p-8 text-center shadow-sm dark:bg-slate-900">
        <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-emerald-600" />
        <h1 className="text-2xl font-extrabold">
          {locale === "es" ? "¡Pedido registrado!" : "Order confirmed!"}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {locale === "es" ? "Número de orden:" : "Order number:"}{" "}
          <span className="font-mono font-bold text-teal-700 dark:text-teal-400">
            {resultOrder}
          </span>
        </p>
        <Link
          href="/catalog"
          className="mt-6 inline-block rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white"
        >
          {t.common.goCatalog}
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="rounded-3xl border border-teal-900/10 bg-white p-12 text-center dark:border-teal-300/15 dark:bg-slate-900">
        <p className="text-lg font-semibold">{t.common.emptyCart}</p>
        <Link
          href="/catalog"
          className="mt-4 inline-block rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white dark:bg-teal-500 dark:text-slate-950"
        >
          {t.common.goCatalog}
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <h1 className="text-3xl font-extrabold">{t.nav.cart}</h1>
        {hasLivePet && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
            {t.common.pickupRequired}
          </div>
        )}
        <div className="space-y-3">
          {cart.map((item) => (
            <div
              key={item.key}
              className="flex items-center gap-4 rounded-2xl border border-teal-900/10 bg-white p-4 shadow-sm dark:border-teal-300/15 dark:bg-slate-900"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="h-16 w-16 rounded-xl object-cover"
              />
              <div className="flex-1">
                <p className="font-bold">{item.title}</p>
                <p className="text-xs text-slate-500">
                  {formatCurrency(item.unitPriceCents, locale)}
                </p>
              </div>
              {item.itemType === "product" ? (
                <input
                  type="number"
                  min={item.isBulk ? 0.25 : 1}
                  step={item.isBulk ? 0.25 : 1}
                  value={item.quantity}
                  onChange={(e) => updateQty(item.key, Number(e.target.value))}
                  className="w-20 rounded-lg border border-teal-900/15 px-2 py-1 text-center text-sm dark:border-teal-300/20 dark:bg-slate-800"
                />
              ) : (
                <span className="text-xs font-semibold">x1</span>
              )}
              <button
                type="button"
                onClick={() => removeFromCart(item.key)}
                className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-3xl border border-teal-900/10 bg-white p-6 shadow-sm dark:border-teal-300/15 dark:bg-slate-900"
      >
        <h2 className="text-xl font-bold">{locale === "es" ? "Resumen" : "Summary"}</h2>

        <input
          required
          type="text"
          placeholder={locale === "es" ? "Nombre completo" : "Full name"}
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="w-full rounded-xl border border-teal-900/15 px-3 py-2 text-sm dark:border-teal-300/20 dark:bg-slate-800"
        />
        <input
          required
          type="email"
          placeholder="Email"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          className="w-full rounded-xl border border-teal-900/15 px-3 py-2 text-sm dark:border-teal-300/20 dark:bg-slate-800"
        />

        <div className="grid grid-cols-2 gap-2 text-xs">
          <select
            value={totals.effectiveFulfillment}
            disabled={hasLivePet}
            onChange={(e) => setFulfillment(e.target.value as "pickup" | "delivery")}
            className="rounded-xl border border-teal-900/15 px-2.5 py-2 dark:border-teal-300/20 dark:bg-slate-800"
          >
            <option value="pickup">{locale === "es" ? "Retiro tienda" : "Store pickup"}</option>
            <option value="delivery">{locale === "es" ? "Domicilio" : "Delivery"}</option>
          </select>
          <select
            value={paymentMethod}
            onChange={(e) =>
              setPaymentMethod(e.target.value as "cash" | "transfer_qr" | "card_sim")
            }
            className="rounded-xl border border-teal-900/15 px-2.5 py-2 dark:border-teal-300/20 dark:bg-slate-800"
          >
            <option value="cash">{locale === "es" ? "Efectivo" : "Cash"}</option>
            <option value="transfer_qr">{locale === "es" ? "Transferencia/QR" : "Transfer/QR"}</option>
            <option value="card_sim">{locale === "es" ? "Datáfono" : "Card"}</option>
          </select>
        </div>

        <input
          type="text"
          placeholder={locale === "es" ? "Cupón (ej. HUELLA10)" : "Coupon (e.g. HUELLA10)"}
          value={couponInput}
          onChange={(e) => setCouponInput(e.target.value)}
          className="w-full rounded-xl border border-teal-900/15 px-3 py-2 text-sm dark:border-teal-300/20 dark:bg-slate-800"
        />

        <textarea
          rows={2}
          placeholder={locale === "es" ? "Notas opcionales" : "Optional notes"}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full rounded-xl border border-teal-900/15 px-3 py-2 text-sm dark:border-teal-300/20 dark:bg-slate-800"
        />

        <div className="space-y-1.5 border-t border-slate-200 pt-3 text-sm dark:border-slate-800">
          <div className="flex justify-between">
            <span>{t.common.subtotal}</span>
            <span>{formatCurrency(totals.subtotalCents, locale)}</span>
          </div>
          {totals.discountCents > 0 && (
            <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
              <span>{t.common.discount}</span>
              <span>-{formatCurrency(totals.discountCents, locale)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>{t.common.tax}</span>
            <span>{formatCurrency(totals.taxCents, locale)}</span>
          </div>
          <div className="flex justify-between">
            <span>{t.common.shipping}</span>
            <span>
              {totals.shippingCents === 0
                ? t.common.free
                : formatCurrency(totals.shippingCents, locale)}
            </span>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold dark:border-slate-800">
            <span>{t.common.total}</span>
            <span className="text-teal-700 dark:text-teal-400">
              {formatCurrency(totals.totalCents, locale)}
            </span>
          </div>
        </div>

        {errorMsg && <p className="text-xs font-semibold text-rose-600">{errorMsg}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-teal-700 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60 dark:bg-teal-500 dark:text-slate-950"
        >
          {submitting
            ? "..."
            : locale === "es"
              ? "Confirmar pedido / reserva"
              : "Confirm order / reservation"}
        </button>
      </form>
    </div>
  );
}
