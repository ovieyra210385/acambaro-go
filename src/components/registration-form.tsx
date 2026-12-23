import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { formSchema, type FormType } from "@/lib/forms";
import { waLink } from "@/lib/site";
const titles = {
  local: "Afilia tu local gratis",
  repartidor: "Quiero ser repartidor",
  conductor: "Registro de conductores interesados",
  contacto: "Hablemos de lo local",
};
const fields: Record<FormType, [string, string, string][]> = {
  local: [
    ["business", "Nombre del negocio", "text"],
    ["category", "Giro del negocio", "text"],
    ["name", "Nombre del responsable", "text"],
    ["contact", "WhatsApp", "tel"],
    ["address", "Dirección del negocio", "text"],
    ["hours", "Horario del negocio", "text"],
  ],
  repartidor: [
    ["name", "Nombre completo", "text"],
    ["contact", "WhatsApp", "tel"],
    ["vehicle", "Tipo de vehículo", "text"],
    ["zone", "Zona donde vives", "text"],
  ],
  conductor: [
    ["name", "Nombre completo", "text"],
    ["contact", "WhatsApp", "tel"],
    ["age", "Edad", "number"],
    ["motorcycle", "Modelo de la moto", "text"],
    ["year", "Año de la moto", "number"],
  ],
  contacto: [
    ["name", "Nombre", "text"],
    ["contact", "WhatsApp o correo", "text"],
  ],
};
export function RegistrationForm({ type, onClose }: { type: FormType; onClose: () => void }) {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");
  const [choices, setChoices] = useState({ license: "", helmet: "" });
  const [success, setSuccess] = useState(false);
  const [fallback, setFallback] = useState("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setFallback("");
    const fd = new FormData(e.currentTarget);
    const all = Object.fromEntries(fd);
    const { name, contact, consent, trap, ...details } = all;
    const parsed = formSchema.safeParse({
      formType: type,
      name,
      contact,
      consent: consent === "on",
      trap,
      details: { ...details, ...(type === "conductor" ? choices : {}) },
    });
    if (!parsed.success) {
      setError(
        "Revisa los campos, escribe un WhatsApp de 10 dígitos y acepta el aviso de privacidad. Conductores: edad mínima de 18 años.",
      );
      return;
    }
    // Respaldo si el guardado falla: la misma solicitud por WhatsApp.
    const message = [
      `Hola, envío mi solicitud: ${titles[type]}`,
      ...fields[type].map(([key, label]) => `${label}: ${String(all[key] ?? "")}`),
      ...(type === "conductor"
        ? [`Licencia vigente: ${choices.license}`, `Casco extra: ${choices.helmet}`]
        : []),
      ...(type === "contacto" ? [`Mensaje: ${String(all["message"] ?? "")}`] : []),
    ].join("\n");
    setIsPending(true);
    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;
      if (response.ok && result?.ok) {
        setSuccess(true);
      } else {
        console.error("[registration-form] Envío rechazado por el servidor", {
          status: response.status,
          body: result,
        });
        setError("No se guardó tu solicitud. Intenta de nuevo o mándala por WhatsApp.");
        setFallback(waLink(message));
      }
    } catch (err) {
      console.error("[registration-form] Error al enviar solicitud", err);
      setError("No se pudo enviar. Revisa tu conexión, intenta de nuevo o mándala por WhatsApp.");
      setFallback(waLink(message));
    } finally {
      setIsPending(false);
    }
  }
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="form-dialog">
        <DialogTitle>{titles[type]}</DialogTitle>
        <DialogDescription>
          {type === "conductor"
            ? "Moto-taxi está próximamente. Este registro es solo para expresar interés."
            : "Déjanos tus datos. Tu solicitud se guardará de forma privada."}
        </DialogDescription>
        {success ? (
          <div className="form-success" role="status">
            <CheckCircle2 size={48} />
            <h3>¡Recibimos tu solicitud!</h3>
            <p>Gracias por sumarte a Acámbaro Go. Conservamos tus datos para dar seguimiento.</p>
            <button className="btn btn-primary" onClick={onClose}>
              Listo
            </button>
          </div>
        ) : (
          <form onSubmit={send} className="registration-form">
            {fields[type].map(([key, label, inputType]) => (
              <label key={key}>
                {label}
                <input
                  name={key}
                  type={inputType}
                  required
                  maxLength={600}
                  {...(key === "age" ? { min: 18, max: 100 } : {})}
                />
              </label>
            ))}
            {type === "conductor" && (
              <>
                {(["license", "helmet"] as const).map((key) => (
                  <label key={key} htmlFor={key}>
                    {key === "license" ? "¿Tienes licencia vigente?" : "¿Cuentas con casco extra?"}
                    <Select
                      value={choices[key]}
                      onValueChange={(v) => setChoices({ ...choices, [key]: v })}
                    >
                      <SelectTrigger id={key}>
                        <SelectValue placeholder="Selecciona una opción" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Sí">Sí</SelectItem>
                        <SelectItem value="No">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </label>
                ))}
                <p className="small">
                  Las condiciones para conductores y el seguro se darán a conocer antes del
                  lanzamiento. Registrarte no te compromete.
                </p>
              </>
            )}
            {type === "contacto" && (
              <label>
                Mensaje
                <textarea name="message" required maxLength={600} rows={4} />
              </label>
            )}
            <label className="honeypot" aria-hidden="true">
              Sitio web
              <input name="trap" tabIndex={-1} autoComplete="off" />
            </label>
            <label className="consent-check">
              <input type="checkbox" name="consent" required />
              <span>
                Leí y acepto el{" "}
                <Link to="/legal/$slug" params={{ slug: "aviso-de-privacidad" }} target="_blank">
                  aviso de privacidad
                </Link>{" "}
                para atender mi solicitud.
              </span>
            </label>
            {error && (
              <p role="alert" className="form-error">
                {error}
              </p>
            )}
            {fallback && (
              <a className="btn btn-outline" href={fallback} target="_blank" rel="noreferrer">
                Enviar por WhatsApp
              </a>
            )}
            <button className="btn btn-primary" disabled={isPending}>
              {isPending ? "Guardando…" : "Enviar solicitud"}
              <ArrowRight size={17} />
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
