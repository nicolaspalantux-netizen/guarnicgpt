import { motion } from "framer-motion";
import FadeIn from "./components/FadeIn";
import "./index.css";

/*
  IMPORTANTE:
  Este archivo asume que existe un objeto `assets` exportado desde ./assets
  con estas claves:

  assets = {
    logo,
    dtBadge,
    hero,
    dashboard
  }

  Si no tenés dashboard, por ahora usá la misma imagen que hero.
*/

import { assets } from "./assets";

const problems = [
  {
    title: "Lo que pasa en terreno no se ve",
    text: "La falta de visibilidad en tiempo real dificulta supervisar equipos, validar tareas y detectar desvíos antes de que impacten la operación.",
  },
  {
    title: "Las decisiones llegan tarde",
    text: "Cuando la información llega incompleta o después de que algo ocurrió, reaccionar rápido deja de ser una opción.",
  },
  {
    title: "Los datos no son confiables",
    text: "Registros manuales, reportes aislados y poca trazabilidad generan dudas y debilitan el control operativo.",
  },
];

const pillars = [
  {
    eyebrow: "CONTROL",
    title: "Supervisá la operación desde un solo lugar",
    text: "Visualizá equipos, tareas y ejecución en tiempo real para mantener control operativo continuo.",
  },
  {
    eyebrow: "VALIDACIÓN",
    title: "Confirmá lo que realmente ocurrió",
    text: "GPS, fotos, registros y evidencia operativa para pasar del reporte subjetivo a la validación real.",
  },
  {
    eyebrow: "DECISIÓN",
    title: "Convertí la operación en información útil",
    text: "Métricas claras para detectar desvíos, priorizar acciones y tomar mejores decisiones.",
  },
];

const capabilities = [
  "Coordinar equipos operativos en terreno",
  "Asignar tareas y cronogramas con claridad",
  "Validar ejecución con evidencia real",
  "Registrar eventos, inspecciones e incidencias",
  "Monitorear la operación en tiempo real",
  "Obtener métricas para decidir mejor",
];

const industries = [
  {
    title: "Seguridad",
    text: "Control de rondas, registro de eventos y seguimiento de protocolos operativos.",
  },
  {
    title: "Mantenimiento",
    text: "Planificación, ejecución y trazabilidad de tareas con validación en terreno.",
  },
  {
    title: "Energía & Utilities",
    text: "Control de operaciones críticas y supervisión continua de actividades en campo.",
  },
  {
    title: "Servicios técnicos",
    text: "Coordinación de equipos, seguimiento de trabajos y control de ejecución.",
  },
  {
    title: "Operaciones industriales",
    text: "Estandarización, monitoreo continuo y mayor control de procesos operativos.",
  },
];

const faqs = [
  {
    q: "¿Qué resuelve Operonda?",
    a: "Operonda ayuda a coordinar equipos, validar ejecución y supervisar la operación en terreno con más visibilidad, trazabilidad y control.",
  },
  {
    q: "¿Qué tipo de evidencia puede registrar?",
    a: "La operación puede validarse con registros, fotos, ubicación y otros datos de ejecución, según el flujo definido por cada organización.",
  },
  {
    q: "¿Sirve para distintos tipos de operación?",
    a: "Sí. La plataforma se adapta a operaciones de seguridad, mantenimiento, energía, servicios técnicos e industria.",
  },
  {
    q: "¿Qué gana un supervisor con esto?",
    a: "Menos dependencia de reportes aislados, más visibilidad en tiempo real y mejores condiciones para actuar a tiempo.",
  },
];

function App() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <TransitionSection />
        <WhatIsSection />
        <PillarsSection />
        <IndustriesSection />
        <FaqSection />
        <DemoSection />
      </main>
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#inicio" className="brand">
          <img src={assets.logo} alt="Guarnic" />
          <span>GUARNIC</span>
        </a>

        <nav className="nav-links">
          <a href="#problema">Problema</a>
          <a href="#operonda">Operonda</a>
          <a href="#industrias">Industrias</a>
          <a href="#faq">FAQs</a>
        </nav>

        <div className="nav-actions">
          <a className="button button-secondary nav-login" href="#faq">
            Ingresar
          </a>
          <a className="button button-primary" href="#demo">
            Solicitar demo
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="badge-pill">
            <img src={assets.dtBadge} alt="Dirección del Trabajo" />
            <span>Sistema validado por la Dirección del Trabajo de Chile</span>
          </div>

          <h1>Control total de tu operación en terreno, en tiempo real</h1>

          <p className="hero-subtitle">
            Dejá de depender de reportes y suposiciones. Coordiná equipos,
            validá ejecución y tomá decisiones con datos reales.
          </p>

          <ul className="hero-points">
            <li>Visibilidad en tiempo real</li>
            <li>Validación con evidencia operativa</li>
            <li>Control centralizado de la ejecución</li>
          </ul>

          <div className="hero-actions">
            <a className="button button-primary" href="#demo">
              Solicitar demo
            </a>
            <a className="button button-secondary" href="#operonda">
              Ver cómo funciona
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-media"
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        >
          <div className="hero-image-wrap floating-card">
            <img src={assets.hero} alt="Dashboard y operador GUARNIC" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <FadeIn>
      <section className="section" id="problema">
        <div className="container">
          <div className="section-heading center narrow">
            <span className="section-kicker">El problema</span>
            <h2>Hoy operás con información incompleta</h2>
            <p>
              Cuando la operación depende de reportes tardíos, datos dispersos y
              poca visibilidad en terreno, el control se pierde y las decisiones
              llegan tarde.
            </p>
          </div>

          <div className="grid-3">
            {problems.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function TransitionSection() {
  return (
    <FadeIn delay={0.05}>
      <section className="section transition-band">
        <div className="container">
          <div className="transition-track">
            <div className="transition-step transition-step-muted">
              Gestión reactiva
            </div>
            <div className="transition-line" />
            <div className="transition-step transition-step-active">
              Control operativo real
            </div>
          </div>

          <div className="section-heading center narrow">
            <h2>De una operación basada en reportes a una operación basada en hechos</h2>
            <p>
              Operonda transforma lo que ocurre en terreno en información clara,
              trazable y útil para supervisores y gerentes.
            </p>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function WhatIsSection() {
  return (
    <FadeIn delay={0.08}>
      <section className="section" id="operonda">
        <div className="container two-col">
          <div>
            <div className="section-heading left">
              <span className="section-kicker">Qué es Operonda</span>
              <h2>Una plataforma para controlar lo que realmente pasa</h2>
              <p>
                Operonda transforma la operación en una fuente real de
                información. Conecta equipos, tareas y ejecución en terreno con
                una visión clara para supervisar, validar y decidir mejor.
              </p>
            </div>

            <div className="bullet-list">
              {capabilities.map((item, index) => (
                <div className="bullet-item" key={`${item}-${index}`}>
                  <span className="bullet-dot" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="side-visual">
            <div className="media-card">
              <img src={assets.dashboard} alt="Vista de la plataforma Operonda" />
            </div>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function PillarsSection() {
  return (
    <FadeIn delay={0.1}>
      <section className="section">
        <div className="container">
          <div className="section-heading center narrow">
            <span className="section-kicker">Cómo mejora tu operación</span>
            <h2>Menos intuición. Más control.</h2>
            <p>
              La plataforma no solo digitaliza procesos. Ordena la ejecución,
              mejora la trazabilidad y hace visible lo que antes quedaba fuera
              de control.
            </p>
          </div>

          <div className="grid-3">
            {pillars.map((item, index) => (
              <article className="card feature-card" key={`${item.title}-${index}`}>
                <span className="feature-eyebrow">{item.eyebrow}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function IndustriesSection() {
  return (
    <FadeIn delay={0.12}>
      <section className="section" id="industrias">
        <div className="container">
          <div className="section-heading center narrow">
            <span className="section-kicker">Industrias</span>
            <h2>Funciona donde la operación importa</h2>
            <p>
              Operonda se adapta a distintos contextos operativos, manteniendo
              el foco en control, trazabilidad y ejecución real.
            </p>
          </div>

          <div className="grid-5">
            {industries.map((item, index) => (
              <article className="card industry-card" key={`${item.title}-${index}`}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function FaqSection() {
  return (
    <FadeIn delay={0.14}>
      <section className="section section-soft" id="faq">
        <div className="container faq-layout">
          <div className="section-heading left faq-copy">
            <span className="section-kicker">Preguntas frecuentes</span>
            <h2>Lo importante, sin vueltas</h2>
            <p>
              Si la operación en terreno es crítica para tu organización, estas
              son las preguntas que importan de verdad.
            </p>
          </div>

          <div className="faq-list">
            {faqs.map((item) => (
              <details className="faq-item" key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function DemoSection() {
  return (
    <FadeIn delay={0.16}>
      <section className="section" id="demo">
        <div className="container">
          <div className="demo-box">
            <div className="demo-copy">
              <span className="section-kicker">Demo</span>
              <h2>¿Listo para dejar de operar a ciegas?</h2>
              <p>
                Transformá tu operación en una fuente de datos real y empezá a
                tomar mejores decisiones con más visibilidad y más control.
              </p>
            </div>

            <form className="demo-form">
              <label>
                Nombre y apellido
                <input type="text" placeholder="Tu nombre completo" />
              </label>

              <label>
                E-mail
                <input type="email" placeholder="tu@email.com" />
              </label>

              <label>
                Teléfono
                <input type="tel" placeholder="Tu número" />
              </label>

              <button type="button" className="button button-primary button-block">
                Solicitar demo
              </button>
            </form>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#inicio" className="brand brand-footer">
            <img src={assets.logo} alt="Guarnic" />
            <span>GUARNIC</span>
          </a>
          <p>
            Visibilidad, coordinación y control en un solo lugar para operar en
            terreno con menos fricción y más criterio.
          </p>
        </div>

        <div className="footer-links">
          <a href="#problema">Problema</a>
          <a href="#operonda">Operonda</a>
          <a href="#industrias">Industrias</a>
          <a href="#faq">FAQs</a>
          <a href="#demo">Solicitar demo</a>
        </div>
      </div>
    </footer>
  );
}

export default App;