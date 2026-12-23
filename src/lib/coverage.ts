import { zones } from "./site";

export interface ColonyMatch {
  colony: string;
  zoneName: string;
  price: string;
  note: string;
}

export function normalizeQuery(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

export const allCoveredColonies: ColonyMatch[] = zones.flatMap((zone) =>
  zone.colonies.map((colony) => ({
    colony,
    zoneName: zone.name,
    price: zone.price,
    note: zone.note,
  })),
);

export function searchColonies(rawQuery: string, limit = 8): ColonyMatch[] {
  const query = normalizeQuery(rawQuery);
  if (!query) return [];

  const prefixMatches: ColonyMatch[] = [];
  const partialMatches: ColonyMatch[] = [];

  for (const entry of allCoveredColonies) {
    const normalized = normalizeQuery(entry.colony);
    if (normalized.startsWith(query)) {
      prefixMatches.push(entry);
    } else if (normalized.includes(query)) {
      partialMatches.push(entry);
    }
  }

  return [...prefixMatches, ...partialMatches].slice(0, limit);
}

export const zone3Info = zones.find((z) => z.colonies.length === 0) ?? {
  name: "Zona 3 · Alejadas",
  price: "$35 a $40 MXN",
  note: "Solo con cotización previa por WhatsApp.",
  colonies: [],
};
