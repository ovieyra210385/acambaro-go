import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, MapPin, ArrowUpRight, MessageCircle, Facebook } from "lucide-react";
import { site, business, waLink, legalLinks } from "@/lib/site";
import { RegistrationForm } from "./registration-form";
const nav: [string, string][] = [
  ["como-funciona", "Cómo funciona"],
  ["la-app", "La app"],
  ["locales", "Para locales"],
  ["repartidores", "Repartidores"],
  ["tarifas", "Tarifas"],
  ["preguntas", "Preguntas frecuentes"],
  ["contacto", "Contacto"],
];
export function SiteHeader() {
  const [menu, setMenu] = useState(false);
  const [form, setForm] = useState(false);
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Acámbaro Go, inicio">
            <img src="/logo-icon.png" alt="Acámbaro Go" width={42} height={42} />
            <span>
              Acámbaro <b>Go</b>
            </span>
          </Link>
          <nav className={menu ? "main-nav is-open" : "main-nav"} aria-label="Navegación principal">
            {nav.map(([id, label]) => (
              <Link key={id} to="/" hash={id} onClick={() => setMenu(false)}>
                {label}
              </Link>
            ))}
          </nav>
          <button className="btn btn-primary header-cta" onClick={() => setForm(true)}>
            Afilia tu local
            <ArrowUpRight size={16} />
          </button>
          <button
            className="mobile-toggle"
            aria-label={menu ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {form && <RegistrationForm type="local" onClose={() => setForm(false)} />}
    </>
  );
}
export function SiteFooter() {
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <Link to="/" className="brand">
              <img src="/logo-icon.png" alt="Acámbaro Go" width={40} height={40} />
              <span>
                Acámbaro <b>Go</b>
              </span>
            </Link>
            <p>
              Lo local, a tu puerta:
              <br />
              mismo precio que en el local.
            </p>
            <span className="footer-location">
              <MapPin size={16} />
              Acámbaro, Guanajuato, México
            </span>
          </div>
          <div>
            <h3>Conoce Acámbaro Go</h3>
            {nav.map(([id, label]) => (
              <Link key={id} to="/" hash={id}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Información legal</h3>
            {legalLinks.map((l) => (
              <Link key={l.slug} to="/legal/$slug" params={{ slug: l.slug }}>
                {l.title}
              </Link>
            ))}
            <button
              className="footer-cookie"
              onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
            >
              Configuración de cookies
            </button>
          </div>
          <div>
            <h3>Platiquemos</h3>
            <a href={waLink()} target="_blank" rel="noreferrer">
              WhatsApp: {site.phoneDisplay}
              <ArrowUpRight size={15} />
            </a>
            <a href={`mailto:${business.email}`}>{business.email}</a>
            <p>{business.hours}</p>
            <a href={site.facebook} target="_blank" rel="noreferrer">
              <Facebook size={17} />
              Facebook
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} Acámbaro Go. Operado por {business.legalName}. Todos los
            derechos reservados.
          </span>
          <span>
            Hecho para nuestra comunidad <span className="heart">♥</span>
          </span>
        </div>
      </footer>
      <a
        className="whatsapp-floating"
        href={waLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle size={27} />
      </a>
    </>
  );
}
