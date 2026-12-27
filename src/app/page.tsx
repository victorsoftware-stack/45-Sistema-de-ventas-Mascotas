"use client";

import Link from "next/link";
import { ShieldCheck, PawPrint, ShoppingBag, Store, ArrowRight } from "lucide-react";
import { INITIAL_PETS, INITIAL_PRODUCTS } from "@/db/seed-data";
import { formatCurrency } from "@/lib/i18n";
import { useApp } from "@/components/AppProvider";

export default function HomePage() {
  const { t, locale } = useApp();
  const featuredPets = INITIAL_PETS.slice(0, 3);
  const featuredProducts = INITIAL_PRODUCTS.slice(0, 3);

  return (
    <div className="space-y-14">
      <section className="overflow-hidden rounded-3xl border border-teal-900/10 bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-800 p-8 text-white shadow-xl sm:p-12 dark:border-teal-400/20">
        <div className="max-w-2xl space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold backdrop-blur">
            <ShieldCheck className="h-4 w-4 text-amber-300" />
            {t.hero.badge}
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            {t.hero.title}
          </h1>
          <p className="text-base text-teal-50/90 sm:text-lg">{t.hero.subtitle}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 shadow hover:bg-amber-300"
            >
              {t.hero.ctaCatalog}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pos"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
            >
              <Store className="h-4 w-4" />
              {t.hero.ctaPos}
            </Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: t.stats.pets, value: "5+", icon: PawPrint },
          { label: t.stats.products, value: "6+", icon: ShoppingBag },
          { label: t.stats.vets, value: "100%", icon: ShieldCheck },
          { label: t.stats.pickup, value: "POS + Web", icon: Store },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-teal-900/10 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-teal-300/15 dark:bg-slate-900/60"
          >
            <item.icon className="mb-2 h-5 w-5 text-teal-700 dark:text-teal-400" />
            <p className="text-2xl font-extrabold">{item.value}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">{item.label}</p>
          </div>
        ))}
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">{t.sections.featuredPets}</h2>
          <Link
            href="/catalog?tab=pets"
            className="text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
          >
            {t.sections.viewAll} →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPets.map((pet) => (
            <Link
              key={pet.id}
              href={`/pets/${pet.id}`}
              className="group overflow-hidden rounded-2xl border border-teal-900/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-teal-300/15 dark:bg-slate-900/80"
            >
              <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={pet.imageUrl}
                  alt={pet.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white">
                  {t.status[pet.status]}
                </span>
              </div>
              <div className="space-y-2 p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">{pet.name}</h3>
                  <span className="text-sm font-bold text-teal-700 dark:text-teal-400">
                    {formatCurrency(pet.priceCents, locale)}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {t.species[pet.species]} · {pet.breed}
                </p>
                <p className="line-clamp-2 text-sm text-slate-700 dark:text-slate-300">
                  {locale === "es" ? pet.descriptionEs : pet.descriptionEn}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">{t.sections.featuredProducts}</h2>
          <Link
            href="/catalog?tab=products"
            className="text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
          >
            {t.sections.viewAll} →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((prod) => (
            <Link
              key={prod.id}
              href={`/products/${prod.id}`}
              className="group overflow-hidden rounded-2xl border border-teal-900/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-teal-300/15 dark:bg-slate-900/80"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={prod.imageUrl}
                  alt={locale === "es" ? prod.nameEs : prod.nameEn}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                {prod.isBulk && (
                  <span className="absolute left-3 top-3 rounded-full bg-amber-500 px-2.5 py-1 text-[11px] font-bold text-slate-950">
                    {locale === "es" ? "A granel" : "Bulk"}
                  </span>
                )}
                {prod.isKit && (
                  <span className="absolute left-3 top-3 rounded-full bg-teal-600 px-2.5 py-1 text-[11px] font-bold text-white">
                    Kit
                  </span>
                )}
              </div>
              <div className="space-y-2 p-5">
                <h3 className="text-base font-bold">
                  {locale === "es" ? prod.nameEs : prod.nameEn}
                </h3>
                <p className="text-sm font-bold text-teal-700 dark:text-teal-400">
                  {formatCurrency(prod.variants[0].priceCents, locale)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-amber-500/30 bg-amber-50/80 p-6 dark:border-amber-400/20 dark:bg-amber-950/25">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-amber-900 dark:text-amber-300">
              {t.sections.wellnessTitle}
            </h3>
            <p className="max-w-3xl text-sm text-amber-950/80 dark:text-amber-100/80">
              {t.sections.wellnessBody}
            </p>
          </div>
          <Link
            href="/catalog?tab=pets"
            className="shrink-0 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400"
          >
            {t.common.viewDetail}
          </Link>
        </div>
      </section>
    </div>
  );
}
