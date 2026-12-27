"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/AppProvider";

export default function LoginPage() {
  const router = useRouter();
  const { setUser, locale, t } = useApp();
  const [email, setEmail] = useState("admin@huellaviva.com");
  const [password, setPassword] = useState("Admin123!");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
      } else {
        setUser(data.user);
        router.push("/admin");
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md space-y-6 rounded-3xl border border-teal-900/10 bg-white p-8 shadow-sm dark:border-teal-300/15 dark:bg-slate-900">
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold">{t.nav.login}</h1>
        <p className="text-xs text-slate-500">
          {locale === "es"
            ? "Demo: admin@huellaviva.com / Admin123! · vet@huellaviva.com / Vet12345!"
            : "Demo: admin@huellaviva.com / Admin123! · vet@huellaviva.com / Vet12345!"}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-teal-900/15 px-3 py-2.5 text-sm dark:border-teal-300/20 dark:bg-slate-800"
        />
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-teal-900/15 px-3 py-2.5 text-sm dark:border-teal-300/20 dark:bg-slate-800"
        />
        {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-teal-700 py-2.5 text-sm font-bold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
        >
          {loading ? "..." : t.nav.login}
        </button>
      </form>
    </div>
  );
}
