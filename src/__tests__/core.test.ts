import { describe, it, expect } from "vitest";
import { calculateLineTotalCents, calculateOrderTotals } from "../lib/pricing";
import { sanitizeText, validateImageMagicBytes } from "../lib/security";
import { signSession, verifySession, hasRole } from "../lib/auth";

describe("Pricing & Order rules", () => {
  it("calculates bulk food line totals accurately without float drift", () => {
    expect(calculateLineTotalCents(32000, 1.5)).toBe(48000);
    expect(calculateLineTotalCents(32000, 0.25)).toBe(8000);
  });

  it("forces store pickup when order contains a live pet", () => {
    const totals = calculateOrderTotals({
      lines: [{ unitPriceCents: 1850000, quantity: 1, lineTotalCents: 1850000 }],
      hasLivePet: true,
      fulfillment: "delivery",
    });
    expect(totals.effectiveFulfillment).toBe("pickup");
    expect(totals.shippingCents).toBe(0);
  });

  it("applies percentage coupon and 19% tax correctly", () => {
    const totals = calculateOrderTotals({
      lines: [{ unitPriceCents: 100000, quantity: 1, lineTotalCents: 100000 }],
      hasLivePet: false,
      fulfillment: "delivery",
      coupon: { code: "HUELLA10", discountPercent: 10, minSubtotalCents: 50000, active: true },
    });
    expect(totals.discountCents).toBe(10000);
    expect(totals.taxCents).toBe(17100);
    expect(totals.shippingCents).toBe(15000);
    expect(totals.totalCents).toBe(122100);
  });
});

describe("OWASP Security controls", () => {
  it("strips dangerous angle brackets from notes", () => {
    expect(sanitizeText("<script>alert(1)</script> Nota")).toBe("scriptalert(1)/script Nota");
  });

  it("validates PNG magic bytes and rejects SVG/text files", () => {
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    const svg = new TextEncoder().encode("<svg xmlns='http://www.w3.org/2000/svg'></svg>");
    expect(validateImageMagicBytes(png)).toBe("png");
    expect(validateImageMagicBytes(svg)).toBeNull();
  });

  it("signs, verifies, and enforces RBAC roles on session tokens", () => {
    const token = signSession({
      userId: "u-1",
      name: "Test Vet",
      email: "vet@huellaviva.com",
      role: "vet",
    });
    const session = verifySession(token);
    expect(session?.role).toBe("vet");
    expect(hasRole(session, ["admin", "vet"])).toBe(true);
    expect(hasRole(session, ["admin"])).toBe(false);
    expect(verifySession(`${token}tampered`)).toBeNull();
  });
});
