const envSiteUrl =
  import.meta.env["VITE_SITE_URL"] ||
  (typeof process !== "undefined"
    ? process.env["SITE_URL"] ||
      (process.env["VERCEL_PROJECT_PRODUCTION_URL"]
        ? `https://${process.env["VERCEL_PROJECT_PRODUCTION_URL"]}`
        : undefined)
    : undefined) ||
  "https://acambaro-go.vercel.app";

export const siteUrl = envSiteUrl.replace(/\/+$/, "");
export const shareImage = `${siteUrl}/og.png`;

export const site = {
  name: "Acámbaro Go",
  appUrl: (import.meta.env["VITE_APP_URL"] || "https://acambaro-2-go.lovable.app").replace(
    /\/+$/,
    "",
  ),
  whatsapp: "5214172123609",
  phoneDisplay: "417 212 3609",
  facebook: "https://www.facebook.com/acambarogo",
};

/** Datos confirmados por el dueño (23 de diciembre de 2026). No inventar datos. */
export const business = {
  legalName: "Proteus Digital Media",
  rfc: "PDM200828LC2",
  street: "Av. San Antonio 207, Col. San Isidro",
  postalCode: "38670",
  legalAddress: "Av. San Antonio 207, Col. San Isidro, CP 38670, Acámbaro, Guanajuato, México",
  email: "proteusdigital@yandex.com",
  hours: "Lunes a domingo, de 9:00 a 21:00",
};

/** Cobertura y tarifas. Edita aquí las colonias de cada zona. */
export const zones: { name: string; price: string; note: string; colonies: string[] }[] = [
  {
    name: "Zona 1 · Centro",
    price: "$25 MXN",
    note: "Cobertura regular",
    colonies: [
      "Acámbaro Centro",
      "Guadalupe Victoria",
      "Independencia",
      "Chicoazen",
      "Bellavista",
      "Catalina Gómez de Larrondo",
      "Río Blanco",
      "Loma Bonita",
      "El Vergel",
      "El Mirador",
      "Valle de Acámbaro",
      "Las Arboledas",
      "Villas del Sol",
      "Real del Puente",
      "La Vega del Socorro",
      "Las Flores",
    ],
  },
  {
    name: "Zona 2 · Cercanas",
    price: "$30 MXN",
    note: "Cobertura regular",
    colonies: [
      "San Isidro 1 y 2",
      "Benjamín Méndez",
      "Girasoles",
      "Guadalupe",
      "Solidaridad Ferrocarrilera",
      "Universo",
      "22 de Marzo",
      "El Capulín",
      "La Cima",
      "Vista Alegre",
      "Vista Hermosa",
      "Camelinas",
      "Camelinas II",
      "Agrícola Oriental",
      "Jacarandas",
      "Enrique Velasco Ibarra",
      "22 de Abril",
      "Everardo Morales",
      "06 de Abril",
      "Emilio Carranza",
      "El Derramadero",
      "Campamento FF.CC.",
      "Paraíso Dorado",
      "Pedregal de los Álamos",
      "Los Sauces",
      "La Laja",
      "Las Águilas",
      "Los Pinos",
      "Los Laureles",
      "Los Balcones",
      "Lomas Verdes",
      "Loma Dorada",
      "Luis Echeverría",
      "Las Malayas",
      "Rancho Grande",
      "La Cantera",
    ],
  },
  {
    name: "Zona 3 · Alejadas",
    price: "$35 a $40 MXN",
    note: "Resto de la periferia urbana y comunidades cercanas, solo con cotización previa por WhatsApp. No hay cobertura regular.",
    colonies: [],
  },
];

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
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: shareImage },
      { name: "twitter:image:alt", content: "Acámbaro Go: lo local, a tu puerta" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
