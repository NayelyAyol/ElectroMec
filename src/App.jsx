import {
  Zap,
  Phone,
  MessageCircle,
  MapPin,
  Clock3,
  ShieldCheck,
  Hammer,
  Cable,
  ToggleLeft,
  Wrench,
  Ruler,
  ShieldAlert,
  ShowerHead,
  Fan,
  Snowflake,
  FileText,
  Plug,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Cómo trabajo", href: "#proceso" },
  { label: "Contacto", href: "#contacto" },
];

const TRUST_ITEMS = [
  "Seguridad",
  "Precisión",
  "Confianza",
  "Instalaciones certificadas",
  "Atención a domicilio",
  "Presupuesto sin costo",
];

const SERVICES = [
  { icon: Hammer, title: "Instalaciones y remodelaciones", desc: "Cableado nuevo o adaptado a tu remodelación, de principio a fin." },
  { icon: Cable, title: "Reparación de cables y circuitos", desc: "Ubico la falla y la corrijo sin dañar acabados." },
  { icon: ToggleLeft, title: "Tomas e interruptores", desc: "Piezas nuevas, conexión firme y segura." },
  { icon: Wrench, title: "Mantenimiento eléctrico", desc: "Revisión periódica para prevenir fallas antes de que ocurran." },
  { icon: Ruler, title: "Dimensionamiento de conductores", desc: "Calibre de cable calculado según la carga real del circuito." },
  { icon: ShieldAlert, title: "Cambio de termomagnéticos", desc: "Protección actualizada para tu tablero eléctrico." },
  { icon: Zap, title: "Puestas a tierra", desc: "Instalación certificada que protege equipos y personas." },
  { icon: ShowerHead, title: "Duchas eléctricas", desc: "Circuito dedicado, instalado con norma de seguridad." },
  { icon: Fan, title: "Ventiladores y timbres", desc: "Instalación y conexión de ventiladores de techo y timbres." },
  { icon: Snowflake, title: "Cableado para A/C y soterrados", desc: "Líneas dedicadas para aire acondicionado y tramos bajo piso." },
  { icon: FileText, title: "Planos eléctricos", desc: "Diseño del sistema eléctrico de tu proyecto antes de construir." },
  { icon: Plug, title: "Acometidas", desc: "Conexión desde la red pública hasta tu medidor, según norma." },
];

const WHY_STEPS = [
  { num: "01", title: "Diagnóstico honesto", desc: "Reviso la instalación en sitio y te explico qué pasa, en español simple, sin tecnicismos innecesarios." },
  { num: "02", title: "Trabajo normado", desc: "Dimensionamiento de conductores, puestas a tierra y termomagnéticos calculados para tu carga real." },
  { num: "03", title: "Garantía real", desc: "Si algo falla por el trabajo realizado, vuelvo a revisarlo. Tu tranquilidad no termina cuando me voy." },
];

function Navbar() {
  return (
    <header className="nav-header">
      <div className="container nav-row">
        <a href="#top" className="nav-brand">
          <span className="nav-badge">
            <Zap size={18} strokeWidth={2.4} />
          </span>
          <span className="nav-brand-text">
            Electro<span className="nav-brand-accent">Hogar</span>
          </span>
        </a>
        <nav className="nav-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>
        <a className="nav-cta" href="tel:0989759636">
          <Phone size={15} strokeWidth={2.4} />
          098 975 9636
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <h1 className="hero-title">
            Corriente segura para
            <span className="hero-highlight"> cada rincón</span> de tu hogar
          </h1>
          <p className="hero-lead">
            Instalaciones, reparaciones y mantenimiento eléctrico residencial.
            Diagnóstico claro, trabajo certificado y garantía real, sin
            sorpresas en la factura.
          </p>
          <div className="hero-actions">
            <a className="btn-primary" href="tel:0989759636">
              <Phone size={17} strokeWidth={2.4} />
              Llamar ahora
            </a>
            <a className="btn-ghost" href="https://wa.me/593989759636" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} strokeWidth={2.2} />
              WhatsApp
            </a>
          </div>
          <ul className="hero-meta">
            <li><MapPin size={15} /> Quito y valles aledaños</li>
            <li><Clock3 size={15} /> Respuesta el mismo día</li>
            <li><ShieldCheck size={15} /> Presupuesto sin costo</li>
          </ul>
        </div>

        <div className="hero-visual">
          <svg viewBox="0 0 320 320" fill="none">
            <circle cx="160" cy="160" r="150" className="ring-outer" />
            <circle cx="160" cy="160" r="112" className="ring-inner" />
            <path className="trace" d="M40 100 H120 V160" stroke="var(--gold)" strokeWidth="2" />
            <path className="trace2" d="M280 220 H200 V160" stroke="var(--navy-600)" strokeWidth="2" />
            <path
              d="M172 90 L128 172 H156 L148 230 L200 148 H172 Z"
              fill="var(--gold)"
              className="bolt"
            />
          </svg>
          <div className="float-card float-top">
            <ShieldCheck size={16} color="var(--gold-deep)" />
            <span>Instalación normada</span>
          </div>
          <div className="float-card float-bottom">
            <Clock3 size={16} color="var(--gold-deep)" />
            <span>Mismo día</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const loop = [...TRUST_ITEMS, ...TRUST_ITEMS];
  return (
    <div className="trust-wrap">
      <div className="trust-track">
        {loop.map((item, i) => (
          <span key={i} className="trust-item">
            <span>◆</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function Services() {
  return (
    <section id="servicios" className="section">
      <div className="container">
        <div className="sec-head">
          <span className="sec-eyebrow">Catálogo de servicios</span>
          <h2 className="sec-title">Todo lo eléctrico, resuelto en una sola visita</h2>
          <p className="sec-sub">
            Desde un tomacorriente dañado hasta el plano eléctrico completo
            de tu remodelación. Cada trabajo se entrega dimensionado y
            protegido según norma.
          </p>
        </div>
        <div className="services-grid">
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <article key={title} className="service-card">
              <div className="service-icon">
                <Icon size={20} strokeWidth={1.8} />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="proceso" className="why-section">
      <div className="container">
        <div className="sec-head">
          <span className="sec-eyebrow">Por qué trabajar conmigo</span>
          <h2 className="sec-title">Seguridad, precisión y confianza</h2>
        </div>
        <div className="why-grid">
          {WHY_STEPS.map((s) => (
            <div key={s.num} className="why-card">
              <span className="why-num">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBanner() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-banner">
          <h2>¿Tienes un problema eléctrico<br />ahora mismo?</h2>
          <p>Escríbeme o llama directo, te respondo el mismo día.</p>
          <div className="cta-actions">
            <a className="cta-btn-primary" href="tel:0989759636">
              <Phone size={17} strokeWidth={2.4} />
              098 975 9636
            </a>
            <a className="cta-btn-ghost" href="https://wa.me/593989759636" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} strokeWidth={2.2} />
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contacto" className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="footer-badge">
            <Zap size={16} strokeWidth={2.4} />
          </span>
          <div>
            <b>Servicio Técnico Eléctrico</b>
            <span><MapPin size={12} /> Quito y valles aledaños</span>
          </div>
        </div>
        <div className="footer-links">
          <a href="tel:0989759636"><Phone size={14} /> 098 975 9636</a>
          <a href="https://wa.me/593989759636" target="_blank" rel="noopener noreferrer">
            <MessageCircle size={14} /> WhatsApp
          </a>
          <span className="footer-copy">© 2026 · Todos los derechos reservados</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <WhyUs />
      <CtaBanner />
      <Footer />
    </>
  );
}
