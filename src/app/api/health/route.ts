import { NextResponse } from "next/server";
import { hasDatabaseUrl } from "@/db";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "huellaviva-pet-sales",
    databaseMode: hasDatabaseUrl() ? "neon-postgres" : "memory-demo",
    timestamp: new Date().toISOString(),
  });
}
