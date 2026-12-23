import { createServerFn } from "@tanstack/react-start";
import { formSchema } from "./forms";

const formLabels: Record<string, string> = {
  local: "Afiliación de local",
  repartidor: "Registro de repartidor",
  conductor: "Registro de conductor (moto-taxi)",
  contacto: "Contacto",
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export const submitForm = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => formSchema.parse(data))
  .handler(async ({ data }) => {
    // Campo trampa lleno = bot: se responde igual, sin guardar ni notificar.
    if (data.trap) return { ok: true };

    const hasSupabase = Boolean(
      process.env["SUPABASE_URL"] && process.env["SUPABASE_SERVICE_ROLE_KEY"],
    );
    if (!hasSupabase) {
      console.error(
        "Faltan variables de entorno de Supabase (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).",
      );
      return { ok: false };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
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

    // La solicitud ya quedó guardada: si falla el correo no se le pide al usuario reenviarla.
    const resendApiKey = process.env["RESEND_API_KEY"];
    if (resendApiKey) {
      try {
        const { Resend } = await import("resend");
        const resend = new Resend(resendApiKey);
        const to = process.env["NOTIFICATION_EMAIL"] || "proteusdigital@yandex.com";
        const from = process.env["RESEND_FROM_EMAIL"] || "Acámbaro Go <onboarding@resend.dev>";
        const label = formLabels[data.formType] ?? data.formType;
        const detailsEntries = Object.entries(data.details);
        const textBody = [
          `Tipo: ${label}`,
          `ID: ${id}`,
          `Nombre: ${data.name}`,
          `Contacto: ${data.contact}`,
          ...detailsEntries.map(([key, value]) => `${key}: ${String(value)}`),
        ].join("\n");
        const htmlBody = [
          `<h2>Acámbaro Go: nueva solicitud de ${escapeHtml(label)}</h2>`,
          `<p><strong>ID:</strong> ${escapeHtml(id)}</p>`,
          `<p><strong>Nombre:</strong> ${escapeHtml(data.name)}</p>`,
          `<p><strong>Contacto:</strong> ${escapeHtml(data.contact)}</p>`,
          ...(detailsEntries.length > 0
            ? [
                "<ul>",
                ...detailsEntries.map(
                  ([key, value]) =>
                    `<li><strong>${escapeHtml(key)}:</strong> ${escapeHtml(String(value))}</li>`,
                ),
                "</ul>",
              ]
            : []),
        ].join("\n");

        const result = await resend.emails.send({
          from,
          to: [to],
          subject: `Acámbaro Go: nueva solicitud de ${label}`,
          text: textBody,
          html: htmlBody,
        });
        if (result.error) {
          console.error("Resend no pudo enviar la notificación", id, result.error.message);
        }
      } catch (e) {
        console.error("No se pudo notificar la solicitud", id, e instanceof Error ? e.message : e);
      }
    } else {
      console.warn(
        "RESEND_API_KEY no configurada: solicitud guardada sin notificación por correo.",
      );
    }

    return { ok: true };
  });
