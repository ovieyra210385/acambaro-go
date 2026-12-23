import { describe, it, expect } from "vitest";
import { formSchema } from "@/lib/forms";
describe("Reglas de registros", () => {
  const driver = {
    formType: "conductor",
    name: "Prueba interna",
    contact: "0000000000",
    consent: true,
    details: { age: 18, license: "Sí", motorcycle: "Prueba", year: 2020, helmet: "Sí" },
  };
  it("un conductor debe ser mayor de edad", () => {
    expect(
      formSchema.safeParse({ ...driver, details: { ...driver.details, age: 17 } }).success,
    ).toBe(false);
    expect(formSchema.safeParse(driver).success).toBe(true);
  });
  it("el registro requiere aceptar el aviso", () => {
    expect(formSchema.safeParse({ ...driver, consent: false }).success).toBe(false);
  });
});
