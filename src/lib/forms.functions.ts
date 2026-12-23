import { createServerFn } from "@tanstack/react-start";
import { formSchema } from "./forms";

// In-memory fallback used when Supabase is not configured in the runtime environment.
const inMemorySubmissions: Array<{
  id: string;
  form_type: string;
  name: string;
  contact: string;
  details: Record<string, unknown>;
  created_at: string;
}> = [];

export const submitForm = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => formSchema.parse(data))
  .handler(async ({ data }) => {
    // Campo trampa lleno = bot: se responde igual, sin guardar ni notificar.
    if (data.trap) return { ok: true };
    const id = crypto.randomUUID();
    const hasSupabase = Boolean(
      process.env["SUPABASE_URL"] && process.env["SUPABASE_SERVICE_ROLE_KEY"],
    );
    if (hasSupabase) {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("contact_submissions").insert({
        id,
        form_type: data.formType,
        name: data.name,
        contact: data.contact,
        details: data.details,
      });
      if (error) {
        console.error("No se pudo guardar solicitud", error.code);
        return { ok: false };
      }
    } else {
      console.warn("[AI Studio] Supabase not connected — storing submission in memory");
      inMemorySubmissions.push({
        id,
        form_type: data.formType,
        name: data.name,
        contact: data.contact,
        details: data.details,
        created_at: new Date().toISOString(),
      });
    }
    // La solicitud ya quedó guardada: si falla el correo no se le pide al usuario reenviarla.
    if (process.env["LOVABLE_API_KEY"]) {
      try {
        const { notifyOwner } = await import("@lovable.dev/email-js");
        const result = await notifyOwner(
          {
            subject: `Acámbaro Go: nueva solicitud de ${data.formType}`,
            text: `Nombre: ${data.name}\nContacto: ${data.contact}\n${Object.entries(data.details)
              .map(([key, value]) => `${key}: ${value}`)
              .join("\n")}`,
          },
          { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `form-${id}` },
        );
        console.log("owner notification", JSON.stringify(result));
      } catch (e) {
        console.error("No se pudo notificar la solicitud", id, e instanceof Error ? e.message : e);
      }
    }
    return { ok: true };
  });
