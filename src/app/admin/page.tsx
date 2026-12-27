"use client";

import { AlertTriangle, ShieldCheck } from "lucide-react";
import { INITIAL_PETS, INITIAL_PRODUCTS } from "@/db/seed-data";
import { formatCurrency } from "@/lib/i18n";
import { useApp } from "@/components/AppProvider";

export default function AdminPage() {
  const { locale, t, user } = useApp();

  const lowStockVariants = INITIAL_PRODUCTS.flatMap((p) =>
    p.variants
      .filter((v) => v.stock <= v.minStock)
      .map((v) => ({ product: p, variant: v }))
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">{t.nav.admin}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {user
              ? `${user.name} · ${user.role.toUpperCase()}`
              : locale === "es"
                ? "Vista de resumen (inicia sesión como Admin o Veterinario para editar estados)."
                : "Summary view (sign in as Admin or Vet to edit statuses)."}
          </p>
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-teal-900/10 bg-white p-5 dark:border-teal-300/15 dark:bg-slate-900">
          <p className="text-xs text-slate-500">{t.stats.pets}</p>
          <p className="text-3xl font-extrabold">
            {INITIAL_PETS.filter((p) => p.status === "available").length}
          </p>
        </div>
        <div className="rounded-2xl border border-teal-900/10 bg-white p-5 dark:border-teal-300/15 dark:bg-slate-900">
          <p className="text-xs text-slate-500">{t.common.lowStock}</p>
          <p className="text-3xl font-extrabold text-amber-600">{lowStockVariants.length}</p>
        </div>
        <div className="rounded-2xl border border-teal-900/10 bg-white p-5 dark:border-teal-300/15 dark:bg-slate-900">
          <p className="text-xs text-slate-500">{t.stats.vets}</p>
          <p className="text-3xl font-extrabold text-emerald-600">
            {INITIAL_PETS.filter((p) => p.vetApproved).length}/{INITIAL_PETS.length}
          </p>
        </div>
      </section>

      <section className="space-y-3 rounded-3xl border border-amber-500/30 bg-white p-6 dark:bg-slate-900">
        <h2 className="flex items-center gap-2 text-lg font-bold text-amber-700 dark:text-amber-400">
          <AlertTriangle className="h-5 w-5" />
          {locale === "es" ? "Alertas de stock mínimo" : "Low stock alerts"}
        </h2>
        <div className="divide-y divide-slate-200 text-sm dark:divide-slate-800">
          {lowStockVariants.map(({ product, variant }) => (
            <div key={variant.id} className="flex items-center justify-between py-2.5">
              <div>
                <p className="font-semibold">
                  {locale === "es" ? product.nameEs : product.nameEn}
                </p>
                <p className="text-xs text-slate-500">
                  {variant.sku} · {locale === "es" ? variant.labelEs : variant.labelEn}
                </p>
              </div>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                {variant.stock} / {variant.minStock}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3 rounded-3xl border border-teal-900/10 bg-white p-6 dark:border-teal-300/15 dark:bg-slate-900">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <ShieldCheck className="h-5 w-5 text-teal-700 dark:text-teal-400" />
          {locale === "es" ? "Estado sanitario de ejemplares" : "Pet wellness status"}
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800">
              <tr>
                <th className="py-2">{locale === "es" ? "Código" : "Code"}</th>
                <th className="py-2">{locale === "es" ? "Nombre" : "Name"}</th>
                <th className="py-2">{t.common.breed}</th>
                <th className="py-2">{t.common.price}</th>
                <th className="py-2">{locale === "es" ? "Estado" : "Status"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {INITIAL_PETS.map((pet) => (
                <tr key={pet.id}>
                  <td className="py-2.5 font-mono text-xs">{pet.code}</td>
                  <td className="py-2.5 font-semibold">{pet.name}</td>
                  <td className="py-2.5 text-slate-600 dark:text-slate-400">{pet.breed}</td>
                  <td className="py-2.5">{formatCurrency(pet.priceCents, locale)}</td>
                  <td className="py-2.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold text-white ${
                        pet.status === "available" ? "bg-emerald-600" : "bg-amber-600"
                      }`}
                    >
                      {t.status[pet.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
