import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";
import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";
export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const policy = pathname === "/legal/aviso-de-privacidad";
  useEffect(() => {
    void needsAnswer(["analytics"]).then(setOpen);
    return onConsentChange(() => setAnalytics(readChoice("analytics") === "granted"));
  }, []);
  useEffect(() => {
    const show = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setSettings(true);
      setOpen(true);
    };
    window.addEventListener("open-cookie-settings", show);
    return () => window.removeEventListener("open-cookie-settings", show);
  }, []);
  function choose(granted: boolean) {
    saveChoices({ analytics: granted ? "granted" : "denied" });
    setOpen(false);
    setSettings(false);
  }
  const content = (
    <>
      <h2 className="cookie-heading">
        {settings ? "Configuración de cookies" : "Tú eliges cómo mejorar el sitio"}
      </h2>
      <p>
        Contamos visitas sin identificarte. Si aceptas, también medimos clics. Esto nos ayuda a
        mejorar el sitio.
      </p>
      <Link to="/legal/$slug" params={{ slug: "aviso-de-privacidad" }}>
        Leer aviso de privacidad
      </Link>
      {settings && (
        <div className="cookie-settings">
          <p>
            <strong>Necesarias</strong> · Siempre activas
          </p>
          <label>
            <input
              type="checkbox"
              checked={analytics}
              disabled={
                typeof navigator !== "undefined" &&
                (navigator as Navigator & { globalPrivacyControl?: boolean })
                  .globalPrivacyControl === true
              }
              onChange={(e) => setAnalytics(e.target.checked)}
            />{" "}
            Analítica, proporcionada por Lovable
          </label>
          <p className="small">
            Si tu navegador indica Control de Privacidad Global, respetamos esa señal.
          </p>
        </div>
      )}
      <div className="cookie-actions">
        {settings ? (
          <button className="btn btn-outline" onClick={() => choose(analytics)}>
            Guardar preferencias
          </button>
        ) : (
          <>
            <button className="btn btn-outline" onClick={() => choose(false)}>
              Rechazar todo
            </button>
            <button className="btn btn-outline" onClick={() => choose(true)}>
              Aceptar todo
            </button>
          </>
        )}
      </div>
      {!settings && (
        <button className="text-button" onClick={() => setSettings(true)}>
          Configuración de cookies
        </button>
      )}
    </>
  );
  if (!open) return null;
  if (policy) return <aside className="cookie-policy-panel">{content}</aside>;
  return (
    <AlertDialog open={open}>
      <AlertDialogContent className="cookie-dialog">
        <AlertDialogTitle className="sr-only">Preferencias de privacidad</AlertDialogTitle>
        <AlertDialogDescription className="sr-only">
          Elige si permites medición de clics.
        </AlertDialogDescription>
        {content}
      </AlertDialogContent>
    </AlertDialog>
  );
}
