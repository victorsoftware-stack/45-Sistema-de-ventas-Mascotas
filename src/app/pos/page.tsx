"use client";

import { useState } from "react";
import { INITIAL_PRODUCTS } from "@/db/seed-data";
import { formatCurrency } from "@/lib/i18n";
import { useApp } from "@/components/AppProvider";

export default function PosPage() {
  const { locale, t } = useApp();
  const [ticket, setTicket] = useState<{ title: string; priceCents: number; qty: number }[]>([]);
  const [cashGiven, setCashGiven] = useState<string>("");

  const addItem = (title: string, priceCents: number) => {
    setTicket((prev) => {
      const idx = prev.findIndex((i) => i.title === title);
      if (idx >= 0) {
        return prev.map((i, k) => (k === idx ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { title, priceCents, qty: 1 }];
    });
  };

  const subtotal = ticket.reduce((acc, i) => acc + i.priceCents * i.qty, 0);
  const tax = Math.round(subtotal * 0.19);
  const total = subtotal + tax;
  const givenCents = Math.round((Number(cashGiven) || 0) * 100);
  const changeCents = givenCents - total;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold">{t.nav.pos}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {locale === "es"
            ? "Mostrador rápido con cálculo automático de IVA y cambio."
            : "Fast counter checkout with automatic tax and change calculation."}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
          {INITIAL_PRODUCTS.flatMap((p) =>
            p.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => addItem(`${locale === "es" ? p.nameEs : p.nameEn} (${v.sku})`, v.priceCents)}
                className="flex items-center justify-between rounded-2xl border border-teal-900/10 bg-white p-4 text-left shadow-sm transition hover:border-teal-600 dark:border-teal-300/15 dark:bg-slate-900"
              >
                <div>
                  <p className="text-sm font-bold">{locale === "es" ? p.nameEs : p.nameEn}</p>
                  <p className="text-xs text-slate-500">
                    {v.sku} · {locale === "es" ? v.labelEs : v.labelEn}
                  </p>
                </div>
                <span className="ml-2 text-sm font-extrabold text-teal-700 dark:text-teal-400">
                  {formatCurrency(v.priceCents, locale)}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="space-y-4 rounded-3xl border border-teal-900/10 bg-white p-6 shadow-sm dark:border-teal-300/15 dark:bg-slate-900">
          <h2 className="text-lg font-bold">{locale === "es" ? "Ticket de venta" : "Sale ticket"}</h2>
          {ticket.length === 0 ? (
            <p className="text-xs text-slate-500">
              {locale === "es" ? "Selecciona productos a la izquierda." : "Select products on the left."}
            </p>
          ) : (
            <div className="space-y-2 text-xs">
              {ticket.map((i) => (
                <div key={i.title} className="flex justify-between gap-2">
                  <span>
                    {i.qty}x {i.title}
                  </span>
                  <span className="font-semibold">{formatCurrency(i.priceCents * i.qty, locale)}</span>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-1 border-t border-slate-200 pt-3 text-sm dark:border-slate-800">
            <div className="flex justify-between">
              <span>{t.common.subtotal}</span>
              <span>{formatCurrency(subtotal, locale)}</span>
            </div>
            <div className="flex justify-between">
              <span>{t.common.tax}</span>
              <span>{formatCurrency(tax, locale)}</span>
            </div>
            <div className="flex justify-between text-base font-extrabold">
              <span>{t.common.total}</span>
              <span className="text-teal-700 dark:text-teal-400">{formatCurrency(total, locale)}</span>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold">
              {locale === "es" ? "Efectivo recibido (COP)" : "Cash received (COP)"}
            </label>
            <input
              type="number"
              value={cashGiven}
              onChange={(e) => setCashGiven(e.target.value)}
              placeholder="0"
              className="w-full rounded-xl border border-teal-900/15 px-3 py-2 text-sm dark:border-teal-300/20 dark:bg-slate-800"
            />
            {cashGiven && (
              <p
                className={`text-xs font-bold ${
                  changeCents >= 0 ? "text-emerald-700 dark:text-emerald-400" : "text-rose-600"
                }`}
              >
                {locale === "es" ? "Cambio:" : "Change:"} {formatCurrency(Math.max(0, changeCents), locale)}
              </p>
            )}
          </div>

          <div className="no-print flex gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex-1 rounded-xl bg-teal-700 py-2.5 text-xs font-bold text-white dark:bg-teal-500 dark:text-slate-950"
            >
              {locale === "es" ? "Imprimir recibo" : "Print receipt"}
            </button>
            <button
              type="button"
              onClick={() => {
                setTicket([]);
                setCashGiven("");
              }}
              className="rounded-xl border border-teal-900/15 px-3 py-2.5 text-xs font-semibold dark:border-teal-300/20"
            >
              {locale === "es" ? "Limpiar" : "Clear"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
