import { landingRera, projectReraNumber } from "@/lib/utils/rera";

const page = { number: "PR1260002501984", qr: "/qr.webp" };

test("an agent number never counts as the project's", () => {
  expect(projectReraNumber(" A041262600696 ")).toBe("");
  expect(landingRera(page, "A041262600696")).toBe(page);
});

test("the page's number shows until admin enters one", () => {
  expect(landingRera(page, "")).toBe(page);
  expect(landingRera(page, undefined)).toBe(page);
  expect(landingRera(undefined, "")).toBeNull();
});

test("admin's number replaces the page's, without the old QR code", () => {
  expect(landingRera(page, " P52100000001 ")).toEqual({ number: "P52100000001" });
});
