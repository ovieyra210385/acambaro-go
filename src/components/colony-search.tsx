import { useId, useMemo, useState } from "react";
import { ArrowUpRight, CheckCircle2, MapPin, Search, X } from "lucide-react";
import { allCoveredColonies, searchColonies, zone3Info } from "@/lib/coverage";
import { waLink } from "@/lib/site";

export function ColonySearch() {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const trimmed = query.trim();

  const matches = useMemo(() => searchColonies(trimmed, 8), [trimmed]);
  const hasQuery = trimmed.length > 0;

  return (
    <div className="colony-search" role="search" aria-label="Buscar cobertura y tarifa por colonia">
      <div className="colony-search-head">
        <MapPin size={20} aria-hidden="true" />
        <div>
          <h3>Consulta tu colonia al instante</h3>
          <p>Escribe tu colonia para ver si tiene cobertura regular y su tarifa exacta de envío.</p>
        </div>
      </div>

      <div className="colony-search-field">
        <label htmlFor={inputId} className="sr-only">
          Nombre de tu colonia en Acámbaro
        </label>
        <Search size={18} className="colony-search-icon" aria-hidden="true" />
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ej. Centro, San Isidro, El Capulín, Los Sauces…"
          autoComplete="off"
          enterKeyHint="search"
        />
        {hasQuery && (
          <button
            type="button"
            className="colony-search-clear"
            onClick={() => setQuery("")}
            aria-label="Limpiar búsqueda"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="colony-search-results" aria-live="polite">
        {!hasQuery ? (
          <p className="colony-search-hint">
            {allCoveredColonies.length} colonias con cobertura regular en Zonas 1 y 2. Los precios
            son más $5 MXN de cuota de servicio fija por pedido (IVA incluido).
          </p>
        ) : matches.length > 0 ? (
          <ul className="colony-match-list">
            {matches.map((match) => (
              <li key={`${match.zoneName}-${match.colony}`} className="colony-match-card">
                <div className="colony-match-info">
                  <div className="colony-match-title">
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <strong>{match.colony}</strong>
                  </div>
                  <span className="colony-match-meta">
                    {match.zoneName} · {match.note}
                  </span>
                </div>
                <div className="colony-match-action">
                  <div className="colony-match-price">
                    <strong>{match.price}</strong>
                    <small>+ $5 servicio</small>
                  </div>
                  <a
                    className="btn btn-outline colony-match-btn"
                    href={waLink(
                      `Hola, quiero hacer un pedido en ${match.colony} (${match.zoneName}, envío ${match.price}).`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Pedir aquí
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="colony-fallback-card">
            <div>
              <strong>¿No aparece “{trimmed}” en Zonas 1 o 2?</strong>
              <p>
                Puede corresponder a <b>{zone3Info.name}</b> ({zone3Info.price}). {zone3Info.note}
              </p>
            </div>
            <a
              className="btn btn-primary"
              href={waLink(`Hola, ¿tienen cobertura y tarifa de envío para la colonia ${trimmed}?`)}
              target="_blank"
              rel="noreferrer"
            >
              Cotizar por WhatsApp
              <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
