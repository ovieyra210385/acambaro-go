import { z } from "zod";
const detail = z.string().trim().min(1, "Completa este campo.").max(600);
const phone = z
  .string()
  .trim()
  .max(30)
  .refine(
    (v) =>
      /^\+?[\d\s()-]+$/.test(v) &&
      v.replace(/\D/g, "").length >= 10 &&
      v.replace(/\D/g, "").length <= 13,
    "Escribe un WhatsApp de 10 dígitos.",
  );
const base = {
  name: detail,
  contact: z.string().trim().min(5).max(160),
  trap: z.string().max(200).default(""),
  consent: z.literal(true),
};
export const formSchema = z.discriminatedUnion("formType", [
  z.object({
    ...base,
    contact: phone,
    formType: z.literal("local"),
    details: z.object({ business: detail, category: detail, address: detail, hours: detail }),
  }),
  z.object({
    ...base,
    contact: phone,
    formType: z.literal("repartidor"),
    details: z.object({ vehicle: detail, zone: detail }),
  }),
  z.object({
    ...base,
    contact: phone,
    formType: z.literal("conductor"),
    details: z.object({
      age: z.coerce.number().int().min(18).max(100),
      license: z.enum(["Sí", "No"]),
      motorcycle: detail,
      year: z.coerce.number().int().min(1900).max(2100),
      helmet: z.enum(["Sí", "No"]),
    }),
  }),
  z.object({ ...base, formType: z.literal("contacto"), details: z.object({ message: detail }) }),
]);
export type FormType = z.infer<typeof formSchema>["formType"];
