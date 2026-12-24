import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { legalContent } from "@/lib/legal";
import { business, pageHead, site, waLink } from "@/lib/site";
export const Route = createFileRoute("/legal/$slug")({
  loader: ({ params }) => {
    const content = legalContent[params.slug];
    if (!content) throw notFound();
    return content;
  },
  head: ({ loaderData, params }) =>
    pageHead(
      loaderData?.title ?? "Documento no encontrado",
      loaderData?.intro ?? "Documentos legales de Acámbaro Go.",
      `/legal/${params.slug}`,
    ),
  component: LegalPage,
  errorComponent: () => (
    <div className="legal-page">
      <h1>No pudimos abrir este documento</h1>
      <Link to="/">Volver al inicio</Link>
    </div>
  ),
  notFoundComponent: () => (
    <div className="legal-page">
      <h1>Documento no encontrado</h1>
      <Link to="/">Volver al inicio</Link>
    </div>
  ),
});
function LegalPage() {
  const content = Route.useLoaderData();
  return (
    <main className="legal-page">
      <Link to="/" className="back-link">
        ← Volver al inicio
      </Link>
      <span className="eyebrow">ACÁMBARO GO · DOCUMENTOS LEGALES</span>
      <h1>{content.title}</h1>
      <p className="legal-intro">{content.intro}</p>
      {content.sections.map(([title, text]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
          {title === "Analítica del sitio" && (
            <p><a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">Política de privacidad de Lovable</a></p>
          )}
        </section>
      ))}
      <p className="legal-note">
        Última actualización: {content.updatedAt ?? "23 de diciembre de 2026"}. Dudas: {business.email} o{" "}
        <a href={waLink()} target="_blank" rel="noreferrer">
          WhatsApp {site.phoneDisplay}
        </a>
        .
      </p>
    </main>
  );
}
