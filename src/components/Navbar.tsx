"use client";

import Link from "next/link";
import { PawPrint, ShoppingCart, Sun, Moon, Globe, LogOut, User } from "lucide-react";
import { useApp } from "./AppProvider";

export function Navbar() {
  const { t, locale, setLocale, dark, toggleDark, cart, user, setUser } = useApp();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-teal-900/10 bg-[#faf9f5]/90 backdrop-blur dark:border-teal-400/15 dark:bg-[#0b1716]/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-teal-800 dark:text-teal-300">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm dark:bg-teal-500 dark:text-slate-950">
            <PawPrint className="h-5 w-5" />
          </span>
          <span className="text-lg tracking-tight">{t.brand}</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="/" className="hover:text-teal-700 dark:hover:text-teal-300">
            {t.nav.home}
          </Link>
          <Link href="/catalog" className="hover:text-teal-700 dark:hover:text-teal-300">
            {t.nav.catalog}
          </Link>
          <Link href="/pos" className="hover:text-teal-700 dark:hover:text-teal-300">
            {t.nav.pos}
          </Link>
          <Link href="/admin" className="hover:text-teal-700 dark:hover:text-teal-300">
            {t.nav.admin}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLocale(locale === "es" ? "en" : "es")}
            className="inline-flex items-center gap-1 rounded-lg border border-teal-900/15 px-2.5 py-1.5 text-xs font-semibold hover:bg-teal-50 dark:border-teal-300/20 dark:hover:bg-teal-950"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5" />
            {locale.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={toggleDark}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-teal-900/15 hover:bg-teal-50 dark:border-teal-300/20 dark:hover:bg-teal-950"
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href="/cart"
            className="relative inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">{t.nav.cart}</span>
            {cart.length > 0 && (
              <span className="ml-0.5 rounded-full bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold text-slate-950">
                {cart.length}
              </span>
            )}
          </Link>

          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 rounded-lg border border-teal-900/15 px-2.5 py-1.5 text-xs font-medium hover:bg-red-50 hover:text-red-700 dark:border-teal-300/20 dark:hover:bg-red-950/40"
              title={`${user.name} (${user.role})`}
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.nav.logout}</span>
            </button>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1 rounded-lg border border-teal-900/15 px-2.5 py-1.5 text-xs font-medium hover:bg-teal-50 dark:border-teal-300/20 dark:hover:bg-teal-950"
            >
              <User className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.nav.login}</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
