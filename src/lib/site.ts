export const siteUrl = "https://acambaro-go.lovable.app";
export const shareImage = `${siteUrl}/og.png`;

export const site = {
  name: "Acámbaro Go",
  whatsapp: "5214172123609",
  phoneDisplay: "417 212 3609",
  facebook: "https://www.facebook.com/acambarogo",
};

/**
 * Datos del negocio que faltan por confirmar. Al llenar un valor (entre comillas)
 * aparece en el sitio y en los documentos legales; mientras sea null se muestra
 * un texto neutro. No inventar datos.
 */
export const pending: Record<
  "legalName" | "legalAddress" | "privacyEmail" | "contactEmail" | "hours" | "colonies",
  string | null
> = {
  legalName: null,
  legalAddress: null,
  privacyEmail: null,
  contactEmail: null,
  hours: null,
  colonies: null,
};

export function waLink(text?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const legalLinks = [
  { slug: "aviso-de-privacidad", title: "Aviso de privacidad" },
  { slug: "terminos-y-condiciones", title: "Términos y condiciones" },
  { slug: "terminos-locales", title: "Términos para locales" },
  { slug: "terminos-repartidores", title: "Términos para repartidores" },
  { slug: "cancelaciones", title: "Cancelaciones y devoluciones" },
  { slug: "terminos-moto-taxi", title: "Términos de moto-taxi" },
];

export function pageHead(title: string, description: string, path = "/") {
  const fullTitle = `${title} | ${site.name}`;
  const url = `${siteUrl}${path}`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: "es_MX" },
      { property: "og:site_name", content: site.name },
      { property: "og:image", content: shareImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Acámbaro Go: lo local, a tu puerta" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: shareImage },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
