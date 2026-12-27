import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { hasRole, verifySession } from "@/lib/auth";
import { memoryStore } from "@/lib/store";

const statusSchema = z.object({
  status: z.enum(["available", "reserved", "delivered"]),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = verifySession(req.cookies.get("hv_session")?.value);
  if (!hasRole(session, ["admin", "vet"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const body = await req.json().catch(() => null);
  const parsed = statusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const pet = memoryStore.getPets().find((p) => p.id === id);
  if (!pet) {
    return NextResponse.json({ error: "Pet not found" }, { status: 404 });
  }

  pet.status = parsed.data.status;
  return NextResponse.json({ pet });
}
