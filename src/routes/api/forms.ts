import { createFileRoute } from "@tanstack/react-router";
import { processFormSubmission } from "@/lib/forms.server";

function jsonResponse(payload: Record<string, unknown>, status: number) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export const Route = createFileRoute("/api/forms")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch (err) {
          console.error("[api/forms] JSON inválido en la solicitud", err);
          return jsonResponse({ ok: false, error: "invalid_json" }, 400);
        }

        try {
          const result = await processFormSubmission(body);
          return jsonResponse(
            result.error ? { ok: result.ok, error: result.error } : { ok: result.ok },
            result.status,
          );
        } catch (err) {
          console.error("[api/forms] Error inesperado al procesar formulario", err);
          return jsonResponse({ ok: false, error: "server_error" }, 500);
        }
      },
    },
  },
});
