import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { signSession, type Role } from "@/lib/auth";
import { checkRateLimit, loginSchema } from "@/lib/security";

const DEMO_USERS: { id: string; name: string; email: string; role: Role; passwordHash: string }[] = [
  {
    id: "u-admin",
    name: "Admin HuellaViva",
    email: "admin@huellaviva.com",
    role: "admin",
    passwordHash: bcrypt.hashSync("Admin123!", 10),
  },
  {
    id: "u-vet",
    name: "Dra. Camila Rojas",
    email: "vet@huellaviva.com",
    role: "vet",
    passwordHash: bcrypt.hashSync("Vet12345!", 10),
  },
  {
    id: "u-cashier",
    name: "Cajero Principal",
    email: "caja@huellaviva.com",
    role: "cashier",
    passwordHash: bcrypt.hashSync("Caja123!", 10),
  },
];

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (!checkRateLimit(`login:${ip}`, 10, 60_000)) {
    return NextResponse.json({ error: "Too many login attempts" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid credentials format" }, { status: 400 });
  }

  const user = DEMO_USERS.find((u) => u.email.toLowerCase() === parsed.data.email.toLowerCase());
  if (!user || !bcrypt.compareSync(parsed.data.password, user.passwordHash)) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  const token = signSession({
    userId: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  });

  const res = NextResponse.json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
  res.cookies.set("hv_session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
  return res;
}
