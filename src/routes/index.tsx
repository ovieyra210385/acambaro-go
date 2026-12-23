import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Store,
  ShoppingBag,
  Bike,
  MapPin,
  Check,
  ShieldCheck,
  Heart,
  ReceiptText,
  Coins,
  PackageCheck,
  Smartphone,
  ChevronDown,
  Navigation,
  Clock,
  CreditCard,
  Mail,
  MessageCircle,
  Sparkles,
  LocateFixed,
  Facebook,
  BellRing,
  BarChart3,
  Ticket,
  UserCheck,
  Wallet,
} from "lucide-react";
import { business, pageHead, shareImage, site, siteUrl, waLink, zones } from "@/lib/site";
import { ColonySearch } from "@/components/colony-search";
import { RegistrationForm } from "@/components/registration-form";
import type { FormType } from "@/lib/forms";
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": siteUrl,
  name: site.name,
  description: "Pedidos a locales, comida a domicilio y mandados en Acámbaro, Guanajuato.",
  url: siteUrl,
  image: shareImage,
  logo: `${siteUrl}/logo-icon.png`,
  telephone: "+52 417 212 3609",
  sameAs: [site.facebook],
  legalName: business.legalName,
  email: business.email,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "09:00",
    closes: "21:00",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: business.street,
    postalCode: business.postalCode,
    addressLocality: "Acámbaro",
    addressRegion: "Guanajuato",
    addressCountry: "MX",
  },
  areaServed: { "@type": "City", name: "Acámbaro, Guanajuato, México" },
};
export const Route = createFileRoute("/")({
  head: () => {
    const headData = pageHead(
      "Delivery en Acámbaro: comida a domicilio y mandados",
      "Delivery en Acámbaro, Gto.: comida a domicilio y mandados. Mismo precio que en el local, envío desde $25 MXN. Pide por WhatsApp.",
    );
    return {
      ...headData,
      links: [
        ...headData.links,
        { rel: "preload", as: "image", href: "/images/hero.webp", type: "image/webp" },
      ],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusiness) }],
    };
  },
  component: Home,
});
function Intro({ tag, title, children }: { tag: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="section-intro">
      <span className="eyebrow">{tag}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
function Home() {
  const [form, setForm] = useState<FormType | null>(null);
  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="location-pill">
              <span />
              HECHO EN ACÁMBARO, PARA ACÁMBARO
            </span>
            <h1>
              Llegó
              <br />
              Acámbaro <em>Go</em>
              <span className="heading-dot">.</span>
            </h1>
            <p className="hero-tagline">
              Lo local, a tu puerta:
              <br />
              <strong>mismo precio que en el local.</strong>
            </p>
            <p className="hero-description">
              Tu comida favorita, las compras del día y esos mandados pendientes. Nosotros los
              llevamos, tú disfruta.
            </p>
            <div className="hero-buttons">
              <a
                className="btn btn-primary"
                href={waLink("Hola, quiero hacer un pedido en Acámbaro Go.")}
                target="_blank"
                rel="noreferrer"
              >
                Pide ahora
                <ArrowRight size={19} />
              </a>
              <button className="btn btn-outline" onClick={() => setForm("local")}>
                Afilia tu local gratis
                <Store size={18} />
              </button>
            </div>
            <div className="hero-note">
              <ShieldCheck size={17} />
              Sin precios inflados. Más apoyo al comercio local.
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo">
              <img
                src="/images/hero.webp"
                alt="Repartidor entregando un pedido a una vecina en una calle de pueblo mexicano"
                width={1200}
                height={675}
                fetchPriority="high"
                decoding="sync"
              />
            </div>
            <span className="photo-label">
              <MapPin size={16} />
              De aquí, para ti.
            </span>
            <div className="floating-benefit">
              <div className="floating-icon">
                <Store size={25} />
              </div>
              <div>
                <strong>0% de comisión</strong>
                <span>a nuestros locales</span>
              </div>
              <span className="tiny-check">
                <Check size={13} />
              </span>
            </div>
            <div className="delivery-chip">
              <Bike size={20} />
              <div>
                Envío desde{" "}
                <strong>
                  $25<span> MXN</span>
                </strong>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="promise-strip">
        <div className="container promise-grid">
          <span>
            <Store />
            Apoya al comercio local
          </span>
          <span>
            <ReceiptText />
            Mismos precios de mostrador
          </span>
          <span>
            <Coins />
            Solo $5 de cuota de servicio
          </span>
          <span>
            <MapPin />
            En Acámbaro, Guanajuato
          </span>
        </div>
      </div>
      <section id="como-funciona" className="section container">
        <Intro
          tag="ASÍ DE FÁCIL"
          title={
            <>
              De tu local favorito
              <br />a la puerta de tu casa.
            </>
          }
        >
          Sin complicarte. Sin pagar de más. En tres sencillos pasos.
        </Intro>
        <div className="steps-grid">
          {[
            {
              n: "01",
              icon: Store,
              title: "Elige tu local favorito",
              text: "Encuentra el antojo de hoy entre los negocios de nuestra comunidad.",
            },
            {
              n: "02",
              icon: ShoppingBag,
              title: "Haz tu pedido",
              text: "Pide a precio de mostrador y conoce el costo de envío antes de confirmar.",
            },
            {
              n: "03",
              icon: Bike,
              title: "Recíbelo en tu puerta",
              text: "Un repartidor recoge tu pedido y lo lleva hasta donde estés.",
            },
          ].map((s) => (
            <article className="step-card" key={s.n}>
              <div className="step-top">
                <span className="icon-box">
                  <s.icon size={27} />
                </span>
                <span className="step-number">{s.n}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="benefits-section">
        <div className="container benefits-grid">
          <div className="editorial-image">
            <img
              loading="lazy"
              decoding="async"
              src="/images/familia.webp"
              width={1200}
              height={675}
              alt="Familia compartiendo comida y consultando su pedido"
            />
          </div>
          <div>
            <span className="eyebrow">LO BUENO SE QUEDA AQUÍ</span>
            <h2>
              Más para ti.
              <br />
              Más para Acámbaro.
            </h2>
            <p>
              Cuando pides local, todos ganamos. Una forma más justa de llevar lo que necesitas a tu
              casa.
            </p>
            <div className="benefit-list">
              {[
                [
                  Heart,
                  "Mismo precio que en el local",
                  "Tu antojo no cuesta más por pedirlo a domicilio.",
                ],
                [Bike, "Envío desde $25 MXN", "Según tu zona y la distancia."],
                [ReceiptText, "Cuota fija de $5 MXN", "Clara y por pedido. Sin sorpresas."],
                [PackageCheck, "Pedidos y mandados", "Lo que necesitas, en un solo lugar."],
              ].map(([Icon, title, text]) => {
                const I = Icon as typeof Heart;
                return (
                  <div key={String(title)}>
                    <span className="icon-box">
                      <I size={21} />
                    </span>
                    <div>
                      <h3>{String(title)}</h3>
                      <p>{String(text)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section id="mandados" className="section container split-section">
        <div>
          <span className="eyebrow">TÚ SIGUE CON TU DÍA</span>
          <h2>
            ¿Un mandado?
            <br />
            <em>Nosotros vamos.</em>
          </h2>
          <p>
            Las compras que faltaron, una vuelta pendiente o una entrega al otro lado de la ciudad.
            Te echamos la mano.
          </p>
          <div className="tag-row">
            <span>Compras</span>
            <span>Vueltas</span>
            <span>Entregas</span>
          </div>
          <div className="info-box">
            <ReceiptText size={23} />
            <p>
              Base $25 MXN en zona Centro, $5 MXN por km extra fuera de zona y $10 MXN por parada
              extra. Te cotizamos antes de confirmar.
            </p>
          </div>
          <a
            className="text-link"
            href={waLink("Hola, quiero cotizar un mandado.")}
            target="_blank"
            rel="noreferrer"
          >
            Cotiza tu mandado
            <ArrowUpRight size={19} />
          </a>
        </div>
        <div className="editorial-image">
          <img
            loading="lazy"
            decoding="async"
            src="/images/mandados.webp"
            width={1200}
            height={675}
            alt="Repartidor con compras y mandados en una calle mexicana"
          />
          <span className="image-caption">Del mercado a tu casa. Así de local.</span>
        </div>
      </section>
      <section id="locales" className="locals-section">
        <div className="container">
          <div className="split-section">
            <div className="editorial-image">
              <img
                src="/images/locales.webp"
                loading="lazy"
                decoding="async"
                width={1200}
                height={675}
                alt="Una cocinera preparando un pedido en su fonda"
              />
            </div>
            <div>
              <span className="eyebrow">TU NEGOCIO MERECE MÁS</span>
              <h2>
                Tu venta es tuya.
                <br />
                <em>El 100%.</em>
              </h2>
              <p>
                Sin comisiones que se coman tu ganancia. Mantén tus precios de mostrador y llega a
                más vecinos de Acámbaro.
              </p>
              <div className="commission-callout">
                <strong>
                  0<span>%</span>
                </strong>
                <div>
                  <b>de comisión a locales</b>
                  <p>
                    Tú cocinas, vendes y creces.
                    <br />
                    Nosotros conectamos y entregamos.
                  </p>
                </div>
              </div>
              <button className="btn btn-primary" onClick={() => setForm("local")}>
                Quiero afiliar mi local
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
          <div className="plans-heading">
            <h3>Elige cómo quieres crecer.</h3>
            <p>Empieza gratis. Los servicios adicionales son opcionales.</p>
          </div>
          <div className="plans-grid">
            <article className="plan-card">
              <span className="eyebrow">PLAN BÁSICO</span>
              <h3>
                Gratis<span>para empezar</span>
              </h3>
              <ul>
                <li>
                  <Check />
                  Listado de tu negocio
                </li>
                <li>
                  <Check />
                  Menú limitado
                </li>
                <li>
                  <Check />
                  0% de comisión sobre tus ventas
                </li>
                <li>
                  <Check />
                  Precios de mostrador
                </li>
              </ul>
              <button className="btn btn-outline" onClick={() => setForm("local")}>
                Empezar gratis
                <ArrowRight size={16} />
              </button>
            </article>
            <article className="plan-card featured-plan">
              <span className="plan-badge">MÁS VISIBILIDAD</span>
              <span className="eyebrow">PLAN SOCIO · OPCIONAL</span>
              <h3>
                $199–$349<span>MXN / mes</span>
              </h3>
              <ul>
                <li>
                  <Check />
                  Menú completo
                </li>
                <li>
                  <Check />
                  Mejor posición y promociones
                </li>
                <li>
                  <Check />
                  Reportes para tu negocio
                </li>
                <li>
                  <Check />
                  Cuota fija, sin porcentajes
                </li>
              </ul>
              <button className="btn btn-primary" onClick={() => setForm("local")}>
                Me interesa el Plan Socio
                <ArrowRight size={16} />
              </button>
            </article>
            <article className="promotion-card">
              <Sparkles size={33} />
              <h3>
                Que más vecinos
                <br />
                te conozcan.
              </h3>
              <p>Impulsos publicitarios semanales para tu local.</p>
              <strong>
                Desde $100 <small>MXN</small>
              </strong>
              <button className="text-link" onClick={() => setForm("local")}>
                Quiero saber más
                <ArrowUpRight size={17} />
              </button>
            </article>
          </div>
          <p className="small plan-note">
            Todos los precios incluyen IVA. Para afiliarte: identificación del responsable, datos
            del negocio y método para recibir pagos. El alta toma de 24 a 48 horas hábiles después
            de completar tu registro y entregar tus datos.
          </p>
        </div>
      </section>
      <section id="repartidores" className="section container split-section">
        <div>
          <span className="eyebrow">MUÉVETE CON NOSOTROS</span>
          <h2>
            Conoces las calles.
            <br />
            Ahora conecta a tu ciudad.
          </h2>
          <p>Súmate como repartidor de Acámbaro Go y lleva lo local a cada puerta.</p>
          <ul className="check-list">
            <li>
              <Check />
              Pago claro por cada envío
            </li>
            <li>
              <Check />
              Apoya a los negocios de tu comunidad
            </li>
            <li>
              <Check />
              Trato cercano y canal de soporte
            </li>
          </ul>
          <p className="small">
            Requisitos: ser mayor de edad, INE, licencia de motociclista vigente, casco, moto propia
            en buen estado, comprobante de domicilio, smartphone con datos y cuenta para recibir
            pagos. Pago por envío: Zona 1 $18, Zona 2 $22, Zona 3 $28 a $32 MXN, con corte y pago
            semanal.
          </p>
          <button className="btn btn-primary" onClick={() => setForm("repartidor")}>
            Quiero ser repartidor
            <ArrowRight size={18} />
          </button>
        </div>
        <div className="editorial-image">
          <img
            src="/images/repartidores.webp"
            loading="lazy"
            decoding="async"
            width={1200}
            height={675}
            alt="Repartidor junto a su motocicleta y caja de entrega"
          />
        </div>
      </section>
      <section id="tarifas" className="rates-section">
        <div className="container">
          <Intro tag="CUENTAS CLARAS, SIEMPRE" title="Sabes lo que pagas.">
            El precio de tu compra + envío por zona + $5 de servicio. Así de transparente.
          </Intro>
          <ColonySearch />
          <div className="rates-grid">
            <div className="rate-table">
              <div className="rate-table-title">
                <MapPin size={21} />
                <h3>Tarifas de envío por zona</h3>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Zona de entrega</th>
                    <th>Envío</th>
                  </tr>
                </thead>
                <tbody>
                  {zones.map((z) => (
                    <tr key={z.name}>
                      <td>{z.name}</td>
                      <td>
                        <strong>{z.price}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="small">
                La Zona 3 se cotiza según distancia antes de confirmar. Mandados: base $25 MXN en
                zona Centro, $5 MXN por km extra fuera de zona y $10 MXN por parada extra. Todos los
                precios incluyen IVA.
              </p>
            </div>
            <div className="service-card">
              <ReceiptText size={31} />
              <span>CUOTA DE SERVICIO</span>
              <strong>
                $5<small> MXN</small>
              </strong>
              <p>
                Fija por pedido.
                <br />
                Sin porcentajes sobre tu compra.
              </p>
              <div>
                <ShieldCheck size={17} />
                Se informa antes de confirmar
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="ubicacion" className="section container split-section">
        <div>
          <span className="eyebrow">CERCA DE TI, CON TU PERMISO</span>
          <h2>
            Tu ubicación.
            <br />
            Tú tienes el control.
          </h2>
          <p>
            La app prevista usará tu ubicación para encontrar locales cercanos, calcular el envío y
            ubicar tu entrega. Si no das permiso, podrás escribir tu dirección.
          </p>
          <ul className="check-list">
            <li>
              <Check />
              Solo con quienes atiendan tu pedido
            </li>
            <li>
              <Check />
              No se vende ni se comparte para publicidad
            </li>
            <li>
              <Check />
              Repartidores: seguimiento solo en servicio
            </li>
            <li>
              <Check />
              Puedes desactivar el permiso cuando quieras
            </li>
          </ul>
          <p className="small">
            Este sitio no rastrea tu ubicación. Seguimiento en tiempo real previsto para la app.
            Conservación limitada y derechos ARCO en el aviso de privacidad.
          </p>
        </div>
        <div className="coverage-card">
          <span className="icon-box">
            <MapPin size={30} />
          </span>
          <h3>Estamos en Acámbaro.</h3>
          <p>Guanajuato, México</p>
          <div className="zone-list">
            {zones.map((z) => (
              <details key={z.name}>
                <summary>
                  <span>
                    {z.name} · {z.price}
                  </span>
                  <ChevronDown size={18} />
                </summary>
                <p>{z.note}</p>
                {z.colonies.length > 0 && (
                  <ul>
                    {z.colonies.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                )}
              </details>
            ))}
          </div>
          <p>
            <Clock size={16} /> {business.hours}
          </p>
          <a
            className="text-link"
            href={waLink("Hola, ¿tienen cobertura en mi colonia?")}
            target="_blank"
            rel="noreferrer"
          >
            Consulta tu colonia
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
      <section className="trust-section">
        <div className="container">
          <Intro tag="NOS CUIDAMOS ENTRE TODOS" title="Seguridad y confianza">
            Estamos preparando una experiencia cercana, responsable y transparente.
          </Intro>
          <div className="trust-grid">
            {[
              [
                ShieldCheck,
                "Verificación",
                "Prevemos verificar a repartidores y, al lanzar moto-taxi, a conductores.",
              ],
              [
                Navigation,
                "Seguimiento",
                "Seguimiento GPS en vivo y calificaciones disponibles en la app; no se rastrea en este sitio.",
              ],
              [
                MessageCircle,
                "Siempre en contacto",
                "Soporte por WhatsApp. Respeto, sin acoso ni discriminación para toda la comunidad.",
              ],
            ].map(([Icon, title, text]) => {
              const I = Icon as typeof Heart;
              return (
                <article key={String(title)}>
                  <I size={29} />
                  <h3>{String(title)}</h3>
                  <p>{String(text)}</p>
                </article>
              );
            })}
          </div>
          <p className="small">
            Canal de reportes: WhatsApp 417 212 3609. Si hay una emergencia, llama al 911.
          </p>
        </div>
      </section>
      <section id="la-app" className="app-section">
        <div className="container">
          <Intro
            tag="YA EN LÍNEA"
            title={
              <>
                Conoce <em>la app</em> de Acámbaro Go.
              </>
            }
          >
            Todo lo que ya puedes hacer hoy desde tu navegador en{" "}
            <a href={site.appUrl} target="_blank" rel="noreferrer" className="inline-link">
              {site.appUrl.replace(/^https?:\/\//, "")}
            </a>
            . Pagos en efectivo y transferencia (tarjeta próximamente).
          </Intro>
          <div className="app-grid">
            <article className="app-card">
              <div className="app-card-head">
                <span className="icon-box">
                  <UserCheck size={24} />
                </span>
                <h3>Para clientes</h3>
              </div>
              <ul className="check-list">
                <li>
                  <Check />
                  Cuenta de usuario, catálogo de locales, menú y carrito
                </li>
                <li>
                  <Check />
                  Mandados con descripción libre
                </li>
                <li>
                  <Check />
                  Seguimiento GPS en vivo, historial de pedidos y calificaciones
                </li>
                <li>
                  <Check />
                  <span>
                    <Ticket className="inline-icon" size={14} /> <strong>Rasca y Gana:</strong>{" "}
                    cupones de descuento en horas de menor demanda
                  </span>
                </li>
              </ul>
            </article>
            <article className="app-card">
              <div className="app-card-head">
                <span className="icon-box">
                  <BellRing size={24} />
                </span>
                <h3>Para locales</h3>
              </div>
              <ul className="check-list">
                <li>
                  <Check />
                  Panel propio con pedidos nuevos y alerta de sonido
                </li>
                <li>
                  <Check />
                  Menú autogestionado y control de disponibilidad
                </li>
                <li>
                  <Check />
                  <span>
                    <Wallet className="inline-icon" size={14} /> Saldo y retiros a cuenta CLABE con
                    corte semanal
                  </span>
                </li>
              </ul>
            </article>
            <article className="app-card">
              <div className="app-card-head">
                <span className="icon-box">
                  <BarChart3 size={24} />
                </span>
                <h3>Para repartidores</h3>
              </div>
              <ul className="check-list">
                <li>
                  <Check />
                  Panel dedicado con ganancias claras
                </li>
                <li>
                  <Check />
                  Métricas e historial de entregas realizadas
                </li>
                <li>
                  <Check />
                  Seguimiento GPS activo únicamente durante el pedido
                </li>
              </ul>
            </article>
          </div>
          <div className="app-cta-bar">
            <a className="btn btn-primary" href={site.appUrl} target="_blank" rel="noreferrer">
              Abre la app
              <ArrowUpRight size={18} />
            </a>
            <div className="app-stores app-stores-inline">
              <span>
                <Smartphone size={18} />
                Google Play · Próximamente
              </span>
              <span>
                <Smartphone size={18} />
                App Store · Próximamente
              </span>
            </div>
          </div>
        </div>
      </section>
      <section id="proximamente" className="section container">
        <Intro tag="LO QUE VIENE" title="Más formas de conectar.">
          Nos emociona lo que sigue. Estos servicios todavía no están disponibles.
        </Intro>
        <div className="coming-grid">
          <article className="taxi-card">
            <img
              src="/images/mototaxi.webp"
              loading="lazy"
              decoding="async"
              width={1200}
              height={675}
              alt="Ilustración del futuro servicio de moto-taxi"
            />
            <div>
              <span className="coming-badge">PRÓXIMAMENTE</span>
              <h3>Moto-taxi</h3>
              <p>Viajes cortos en Acámbaro con tarifa por zona y distancia antes de confirmar.</p>
              <p className="small">
                Previsto: conductor verificado, casco para ambos, datos y placas antes de abordar,
                compartir viaje y ayuda. Equipaje ligero. Menores solo acompañados de un adulto. Las
                reglas de seguro, espera y cancelaciones se publicarán antes del lanzamiento.
              </p>
              <button className="text-link" onClick={() => setForm("conductor")}>
                Me interesa ser conductor
                <ArrowUpRight size={17} />
              </button>
            </div>
          </article>
          <article className="plus-card">
            <span className="coming-badge">PRÓXIMAMENTE</span>
            <Sparkles size={40} />
            <h3>
              Acámbaro Go <em>Plus</em>
            </h3>
            <div className="plus-price">
              <strong>
                $99 <small>MXN / mes</small>
              </strong>
              <span>o $990 MXN / año · IVA incluido</span>
            </div>
            <ul className="check-list plus-benefits">
              <li>
                <Check />
                <span>
                  4 envíos gratis al mes en Zona 1 y Zona 2; en Zona 3 pagas solo la diferencia.
                  Compra mínima de $120 MXN. No acumulables; vencen al renovar.
                </span>
              </li>
              <li>
                <Check />
                <span>Cuota de servicio $0 en todos tus pedidos.</span>
              </li>
              <li>
                <Check />
                <span>Prioridad de asignación en horas pico.</span>
              </li>
              <li>
                <Check />
                <span>Cupones exclusivos Rasca y Gana para miembros.</span>
              </li>
              <li>
                <Check />
                <span>Soporte prioritario por WhatsApp.</span>
              </li>
              <li>
                <Check />
                <span>
                  Cancelación en cualquier momento; el beneficio sigue hasta el fin del periodo
                  pagado.
                </span>
              </li>
            </ul>
            <a
              className="btn btn-primary plus-cta"
              href={waLink("Hola, quiero unirme a la lista de espera de Acámbaro Go Plus.")}
              target="_blank"
              rel="noreferrer"
            >
              Lista de espera por WhatsApp
              <ArrowUpRight size={17} />
            </a>
            <p className="small plus-note">
              Aún no disponible. Se activará cuando confirmemos el lanzamiento.
            </p>
          </article>
        </div>
      </section>
      <section className="payment-section container">
        <div>
          <CreditCard size={28} />
          <h3>Paga a tu manera.</h3>
          <p>
            Efectivo contra entrega y transferencia. <br /> Tarjeta: próximamente.
          </p>
        </div>
        <div>
          <ReceiptText size={28} />
          <h3>¿Necesitas factura?</h3>
          <p>
            El local factura tu producto; {business.legalName} factura el envío y la cuota de
            servicio.
          </p>
          <p className="small">
            Pídela a {business.email} con RFC, razón social, régimen fiscal, uso de CFDI y correo de
            envío. Se emite en 5 días hábiles, dentro del mismo mes de la compra. Precios con IVA
            incluido.
          </p>
        </div>
      </section>
      <section id="preguntas" className="section faq-section container">
        <div>
          <span className="eyebrow">POR SI TE LO PREGUNTABAS</span>
          <h2>
            Todo claro,
            <br />
            desde el principio.
          </h2>
          <p>
            ¿Te quedó alguna duda?
            <br />
            Estamos a un mensaje de distancia.
          </p>
          <a className="text-link" href={waLink()} target="_blank" rel="noreferrer">
            Platiquemos por WhatsApp
            <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="faq-list">
          {[
            [
              "¿Cómo hago mi pedido?",
              `Puedes pedir en la app web (${site.appUrl.replace(/^https?:\/\//, "")}) o escribirnos por WhatsApp para consultar el local y la disponibilidad. Este sitio informativo no cobra pedidos. Google Play y App Store están próximamente.`,
            ],
            [
              "¿Cuánto cuesta el envío?",
              "Zona 1 Centro $25 MXN, Zona 2 $30 MXN y Zona 3 de $35 a $40 MXN según distancia, cotizada antes de confirmar. La cuota de servicio es fija de $5 MXN por pedido. Todos los precios incluyen IVA.",
            ],
            [
              "¿Cómo afilio mi local?",
              "Completa el formulario “Afilia tu local gratis”. El Plan Básico es gratuito y no cobramos comisión sobre tus ventas. Plan Socio y publicidad son opcionales.",
            ],
            [
              "¿Cómo me registro como repartidor?",
              "Completa “Quiero ser repartidor” con tu nombre, WhatsApp, vehículo y zona. Necesitas ser mayor de edad y tener INE, licencia de motociclista vigente, casco, moto propia, comprobante de domicilio, smartphone y cuenta para recibir pagos.",
            ],
            [
              "¿Qué colonias tienen cobertura?",
              "La cabecera urbana de Acámbaro: Zonas 1 y 2 con cobertura regular. La Zona 3 solo con cotización previa por WhatsApp. Revisa las colonias en la sección de cobertura.",
            ],
            [
              "¿Necesito compartir mi ubicación?",
              "No. En la app prevista podrás autorizar ubicación o escribir tu dirección manualmente. El sitio actual no solicita tu ubicación. Consulta el aviso de privacidad.",
            ],
            [
              "¿Ya puedo pedir moto-taxi?",
              "Todavía no. Moto-taxi está próximamente. Solo recibimos registros de conductores interesados; no se confirman viajes.",
            ],
            [
              "¿Qué formas de pago hay?",
              "Efectivo contra entrega y transferencia. El pago con tarjeta estará disponible próximamente.",
            ],
            [
              "¿Cómo solicito factura?",
              `El local factura el producto. El envío y la cuota de servicio los factura ${business.legalName}: escribe a ${business.email} con RFC, razón social, régimen fiscal, uso de CFDI y correo de envío. Se emite en 5 días hábiles, dentro del mismo mes de la compra.`,
            ],
            [
              "¿Puedo cancelar un pedido?",
              "Sí. Sin costo mientras el local no haya empezado a preparar. Si ya se preparó, se cobra el producto, y el envío solo si el repartidor ya salió. Los reembolsos se hacen por transferencia en 3 a 5 días hábiles.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <ChevronDown size={19} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section id="contacto" className="contact-section">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">AQUÍ ESTAMOS</span>
            <h2>
              Hagamos que lo local <br />
              llegue más lejos.
            </h2>
            <p>
              Si eres cliente, tienes un negocio o quieres repartir, <br />
              nos dará gusto conocerte.
            </p>
            <div className="contact-links">
              <a href={waLink()} target="_blank" rel="noreferrer">
                <MessageCircle size={21} />
                417 212 3609
                <ArrowUpRight size={16} />
              </a>
              <a href={site.facebook} target="_blank" rel="noreferrer">
                <Facebook size={21} />
                Acámbaro Go en Facebook
                <ArrowUpRight size={16} />
              </a>
              <a href={`mailto:${business.email}`}>
                <Mail size={21} />
                {business.email}
              </a>
              <span>
                <Clock size={21} />
                {business.hours}
              </span>
            </div>
          </div>
          <div className="contact-panel">
            <h3>Cuéntanos, ¿cómo te ayudamos?</h3>
            <p>Envíanos un mensaje y guardaremos tu solicitud para atenderla.</p>
            <button className="btn btn-primary" onClick={() => setForm("contacto")}>
              Enviar un mensaje
              <ArrowRight size={18} />
            </button>
            <span>
              <MapPin size={16} />
              Acámbaro, Guanajuato
            </span>
          </div>
        </div>
      </section>
      {form && <RegistrationForm type={form} onClose={() => setForm(null)} />}
    </main>
  );
}
