import { NextRequest, NextResponse } from "next/server";
import { memoryStore } from "@/lib/store";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const species = searchParams.get("species") || "all";
  const category = searchParams.get("category") || "all";
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  let pets = memoryStore.getPets();
  let products = memoryStore.getProducts();

  if (species !== "all") {
    pets = pets.filter((p) => p.species === species);
    products = products.filter((p) => p.species === species || p.species === "all");
  }
  if (category !== "all") {
    products = products.filter((p) => p.category === category);
  }
  if (q) {
    pets = pets.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.breed.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q)
    );
    products = products.filter(
      (p) =>
        p.nameEs.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.variants.some((v) => v.sku.toLowerCase().includes(q))
    );
  }

  return NextResponse.json({ pets, products });
}
