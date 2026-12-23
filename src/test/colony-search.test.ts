import { describe, expect, it } from "vitest";
import { allCoveredColonies, normalizeQuery, searchColonies } from "@/lib/coverage";

describe("Buscador de colonias", () => {
  it("normaliza acentos, mayúsculas y espacios", () => {
    expect(normalizeQuery("  El   Capulín ")).toBe("el capulin");
  });

  it("encuentra colonias aunque se escriban sin acentos", () => {
    const results = searchColonies("capulin");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0]?.colony).toBe("El Capulín");
    expect(results[0]?.zoneName).toBe("Zona 2 · Cercanas");
    expect(results[0]?.price).toBe("$30 MXN");
  });

  it("devuelve zona 1 y tarifa de $25 MXN para Acámbaro Centro", () => {
    const results = searchColonies("acambaro centro");
    expect(results[0]?.colony).toBe("Acámbaro Centro");
    expect(results[0]?.price).toBe("$25 MXN");
  });

  it("devuelve arreglo vacío cuando no hay texto de búsqueda", () => {
    expect(searchColonies("")).toEqual([]);
    expect(searchColonies("   ")).toEqual([]);
  });

  it("incluye todas las colonias regulares configuradas", () => {
    expect(allCoveredColonies.length).toBeGreaterThanOrEqual(50);
  });
});
