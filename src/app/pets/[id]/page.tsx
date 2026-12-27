"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck, Printer, ArrowLeft, CheckCircle2 } from "lucide-react";
import { INITIAL_PETS } from "@/db/seed-data";
import { formatCurrency } from "@/lib/i18n";
import { useApp } from "@/components/AppProvider";

export default function PetDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { t, locale, addToCart } = useApp();
  const pet = INITIAL_PETS.find((p) => p.id === id);

  if (!pet) {
    notFound();
  }

  const handleReserve = () => {
    addToCart({
      key: `pet:${pet.id}`,
      itemType: "pet",
      referenceId: pet.id,
      title: `${pet.name} (${pet.breed})`,
      unitPriceCents: pet.priceCents,
      quantity: 1,
      imageUrl: pet.imageUrl,
    });
  };

  return (
    <div className="space-y-6">
      <Link
        href="/catalog?tab=pets"
        className="no-print inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:underline dark:text-teal-400"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.nav.catalog}
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-teal-900/10 bg-white shadow-sm dark:border-teal-300/15 dark:bg-slate-900">
          <img src={pet.imageUrl} alt={pet.name} className="h-96 w-full object-cover" />
        </div>

        <div className="space-y-5 rounded-3xl border border-teal-900/10 bg-white p-6 shadow-sm sm:p-8 dark:border-teal-300/15 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                {pet.code} · {t.species[pet.species]}
              </p>
              <h1 className="text-3xl font-extrabold">{pet.name}</h1>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold text-white ${
                pet.status === "available" ? "bg-emerald-600" : "bg-amber-600"
              }`}
            >
              {t.status[pet.status]}
            </span>
          </div>

          <p className="text-2xl font-extrabold text-teal-700 dark:text-teal-400">
            {formatCurrency(pet.priceCents, locale)}
          </p>

          <p className="text-sm text-slate-700 dark:text-slate-300">
            {locale === "es" ? pet.descriptionEs : pet.descriptionEn}
          </p>

          <dl className="grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-4 text-xs dark:bg-slate-800/60">
            <div>
              <dt className="text-slate-500">{t.common.breed}</dt>
              <dd className="font-semibold">{pet.breed}</dd>
            </div>
            <div>
              <dt className="text-slate-500">{t.common.sex}</dt>
              <dd className="font-semibold">
                {pet.sex === "male" ? t.common.male : t.common.female}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">{t.common.birthDate}</dt>
              <dd className="font-semibold">{pet.birthDate}</dd>
            </div>
            <div>
              <dt className="text-slate-500">{t.common.microchip}</dt>
              <dd className="font-mono font-semibold">{pet.microchip}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            {pet.vaccinated && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" /> {t.common.vaccinated}
              </span>
            )}
            {pet.dewormed && (
              <span className="inline-flex items-center gap-1 rounded-full bg-teal-100 px-3 py-1 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                <CheckCircle2 className="h-3.5 w-3.5" /> {t.common.dewormed}
              </span>
            )}
            {pet.vetApproved && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                <ShieldCheck className="h-3.5 w-3.5" /> {t.stats.vets}
              </span>
            )}
          </div>

          <div className="no-print flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              disabled={pet.status !== "available"}
              onClick={handleReserve}
              className="flex-1 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-teal-500 dark:text-slate-950"
            >
              {t.common.reservePet}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl border border-teal-900/20 px-4 py-3 text-sm font-semibold hover:bg-teal-50 dark:border-teal-300/25 dark:hover:bg-teal-950"
            >
              <Printer className="h-4 w-4" />
              {t.common.printSheet}
            </button>
          </div>
        </div>
      </div>

      <section className="rounded-3xl border border-teal-900/10 bg-white p-6 shadow-sm dark:border-teal-300/15 dark:bg-slate-900">
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold">
          <ShieldCheck className="h-5 w-5 text-teal-700 dark:text-teal-400" />
          {locale === "es" ? "Historial sanitario y certificados" : "Health records & certificates"}
        </h2>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {pet.healthRecords.map((hr) => (
            <div key={hr.id} className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
              <div>
                <p className="font-semibold">{locale === "es" ? hr.titleEs : hr.titleEn}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {hr.vetName} {hr.notes ? `· ${hr.notes}` : ""}
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-teal-700 dark:text-teal-400">
                {hr.date}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
