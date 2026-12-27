"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Heart, Search } from "lucide-react";
import { INITIAL_PETS, INITIAL_PRODUCTS } from "@/db/seed-data";
import { formatCurrency } from "@/lib/i18n";
import { useApp } from "@/components/AppProvider";

export default function CatalogPage() {
  const { t, locale, wishlist, toggleWishlist } = useApp();
  const [tab, setTab] = useState<"all" | "pets" | "products">("all");
  const [species, setSpecies] = useState("all");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const filteredPets = useMemo(() => {
    if (tab === "products") return [];
    const q = query.trim().toLowerCase();
    return INITIAL_PETS.filter((p) => {
      if (species !== "all" && p.species !== species) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.breed.toLowerCase().includes(q) &&
        !p.code.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [tab, species, query]);

  const filteredProducts = useMemo(() => {
    if (tab === "pets") return [];
    const q = query.trim().toLowerCase();
    return INITIAL_PRODUCTS.filter((p) => {
      if (species !== "all" && p.species !== species && p.species !== "all") return false;
      if (category !== "all" && p.category !== category) return false;
      if (
        q &&
        !p.nameEs.toLowerCase().includes(q) &&
        !p.nameEn.toLowerCase().includes(q) &&
        !p.variants.some((v) => v.sku.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [tab, species, category, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold">{t.nav.catalog}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">{t.tagline}</p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.common.searchPlaceholder}
            className="w-full rounded-xl border border-teal-900/15 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-teal-600 dark:border-teal-300/20 dark:bg-slate-900"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {(["all", "pets", "products"] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              tab === k
                ? "bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950"
                : "border border-teal-900/15 bg-white hover:bg-teal-50 dark:border-teal-300/20 dark:bg-slate-900"
            }`}
          >
            {k === "all"
              ? t.species.all
              : k === "pets"
                ? locale === "es"
                  ? "Ejemplares"
                  : "Pets"
                : "Pet Shop"}
          </button>
        ))}

        <select
          value={species}
          onChange={(e) => setSpecies(e.target.value)}
          className="rounded-xl border border-teal-900/15 bg-white px-3 py-1.5 text-xs font-medium dark:border-teal-300/20 dark:bg-slate-900"
        >
          {(["all", "dog", "cat", "bird", "fish", "small"] as const).map((s) => (
            <option key={s} value={s}>
              {t.species[s]}
            </option>
          ))}
        </select>

        {tab !== "pets" && (
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-teal-900/15 bg-white px-3 py-1.5 text-xs font-medium dark:border-teal-300/20 dark:bg-slate-900"
          >
            {(["all", "food", "snacks", "accessories", "hygiene", "kits"] as const).map((c) => (
              <option key={c} value={c}>
                {t.categories[c]}
              </option>
            ))}
          </select>
        )}
      </div>

      {filteredPets.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold">{t.sections.featuredPets}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPets.map((pet) => {
              const liked = wishlist.includes(pet.id);
              return (
                <div
                  key={pet.id}
                  className="overflow-hidden rounded-2xl border border-teal-900/10 bg-white shadow-sm dark:border-teal-300/15 dark:bg-slate-900/80"
                >
                  <div className="relative h-48 bg-slate-100 dark:bg-slate-800">
                    <img
                      src={pet.imageUrl}
                      alt={pet.name}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => toggleWishlist(pet.id)}
                      className="absolute right-3 top-3 rounded-full bg-white/90 p-1.5 shadow hover:bg-white dark:bg-slate-900/80"
                      aria-label="Wishlist"
                    >
                      <Heart
                        className={`h-4 w-4 ${liked ? "fill-rose-500 text-rose-500" : "text-slate-600"}`}
                      />
                    </button>
                    <span
                      className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold text-white ${
                        pet.status === "available" ? "bg-emerald-600" : "bg-amber-600"
                      }`}
                    >
                      {t.status[pet.status]}
                    </span>
                  </div>
                  <div className="space-y-2 p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold">{pet.name}</h3>
                      <span className="text-sm font-bold text-teal-700 dark:text-teal-400">
                        {formatCurrency(pet.priceCents, locale)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {t.species[pet.species]} · {pet.breed} · {pet.code}
                    </p>
                    <Link
                      href={`/pets/${pet.id}`}
                      className="mt-2 inline-block w-full rounded-xl bg-teal-700 py-2 text-center text-xs font-bold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
                    >
                      {t.common.viewDetail}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {filteredProducts.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold">{t.sections.featuredProducts}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((prod) => {
              const lowestPrice = Math.min(...prod.variants.map((v) => v.priceCents));
              const lowStock = prod.variants.some((v) => v.stock <= v.minStock);
              return (
                <div
                  key={prod.id}
                  className="overflow-hidden rounded-2xl border border-teal-900/10 bg-white shadow-sm dark:border-teal-300/15 dark:bg-slate-900/80"
                >
                  <div className="relative h-44 bg-slate-100 dark:bg-slate-800">
                    <img
                      src={prod.imageUrl}
                      alt={locale === "es" ? prod.nameEs : prod.nameEn}
                      className="h-full w-full object-cover"
                    />
                    {lowStock && (
                      <span className="absolute right-3 top-3 rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-bold text-slate-950">
                        {t.common.lowStock}
                      </span>
                    )}
                  </div>
                  <div className="space-y-2 p-4">
                    <h3 className="font-bold">
                      {locale === "es" ? prod.nameEs : prod.nameEn}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {t.categories[prod.category]} · {prod.variants.length}{" "}
                      {locale === "es" ? "variante(s)" : "variant(s)"}
                    </p>
                    <p className="text-sm font-bold text-teal-700 dark:text-teal-400">
                      {formatCurrency(lowestPrice, locale)}
                    </p>
                    <Link
                      href={`/products/${prod.id}`}
                      className="mt-2 inline-block w-full rounded-xl bg-teal-700 py-2 text-center text-xs font-bold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
                    >
                      {t.common.viewDetail}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
