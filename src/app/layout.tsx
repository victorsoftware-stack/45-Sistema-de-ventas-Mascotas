import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "HuellaViva — Sistema de Ventas de Mascotas y Pet Shop",
  description:
    "Plataforma integral de adopción/venta responsable de ejemplares, Pet Shop con variantes y alimento a granel, POS y control veterinario.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="min-h-screen antialiased transition-colors">
        <AppProvider>
          <Navbar />
          <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
          <footer className="no-print mt-16 border-t border-teal-900/10 py-8 text-center text-xs text-slate-600 dark:border-teal-300/15 dark:text-slate-400">
            HuellaViva · Next.js + Drizzle ORM + Neon PostgreSQL Free Tier · Vercel
          </footer>
        </AppProvider>
      </body>
    </html>
  );
}
