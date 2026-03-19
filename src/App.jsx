import { useEffect, useState } from 'react'

const assets = {
  logo: 'https://www.figma.com/api/mcp/asset/e1255ac6-5c67-4ab1-8605-0d39f73daa9d',
  dtBadge: 'https://www.figma.com/api/mcp/asset/55d21a3f-e9ee-40f7-be6e-924020d55bbd',
  hero: 'https://www.figma.com/api/mcp/asset/67fe8efb-8a82-4487-944c-892667dbd259',
  about: 'https://www.figma.com/api/mcp/asset/692e6173-b002-46a8-ae35-329c7beecf8d',
  featureAssist: 'https://www.figma.com/api/mcp/asset/dbf71e47-3326-4d67-a4d0-fa20a3fd3358',
  featureRoutes: 'https://www.figma.com/api/mcp/asset/2f31089e-9742-4e61-9c14-8192564a7a21',
  featureTurns: 'https://www.figma.com/api/mcp/asset/621651dd-d65d-46bd-b881-b0081b7465c5',
  featureForms: 'https://www.figma.com/api/mcp/asset/5843a313-75c7-45e4-99b2-06aed3203252',
  featureSupervision: 'https://www.figma.com/api/mcp/asset/b6cce2c6-4dc6-438f-bb51-8d9680c88408',
  industry1: 'https://www.figma.com/api/mcp/asset/c14f4ffb-a9f2-4175-80e8-868edbd9fcc2',
  industry2: 'https://www.figma.com/api/mcp/asset/86183225-2d0b-4b0f-8695-7fb8bb6d9a2f',
  industry3: 'https://www.figma.com/api/mcp/asset/ae41a6a3-69f7-4115-b3dc-66d925015d5a',
}

const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Soluciones', href: '#soluciones' },
  { label: 'Industrias', href: '#industrias' },
  { label: 'Control de asistencia', href: '#desafios' },
  { label: 'FAQs', href: '#faq' },
]

const challengeItems = [
  {
    title: 'Visibilidad limitada',
    text: 'Falta de visibilidad en tiempo real sobre la ubicación de los equipos y el estado de las tareas en terreno.',
  },
  {
    title: 'Gestión ineficiente de rutas y tareas',
    text: 'Dificultad para planificar, asignar y optimizar rutas y actividades, generando retrasos y un uso poco eficiente de los recursos.',
  },
  {
    title: 'Información poco confiable',
    text: 'Registros manuales o dispersos que dificultan consolidar datos operativos, afectando la trazabilidad y el control de la operación.',
  },
]

const features = [
  {
    eyebrow: 'ASISTENCIA',
    title: 'Controla la asistencia del personal con precisión',
    text: 'Registra ingresos y salidas, valida cumplimiento de turnos y asegura trazabilidad operativa en cada jornada.',
    image: assets.featureAssist,
  },
  {
    eyebrow: 'RUTAS Y RECORRIDOS',
    title: 'Planifica y controla rutas operativas',
    text: 'Organiza actividades con cronogramas digitales, alertas automáticas y trazabilidad completa para optimizar la gestión operativa.',
    image: assets.featureRoutes,
  },
  {
    eyebrow: 'TURNOS Y TAREAS',
    title: 'Planifica turnos y asigna cronogramas con total coordinación',
    text: 'Organiza turnos operativos y actividades diarias con cronogramas claros, alertas automáticas y seguimiento continuo.',
    image: assets.featureTurns,
  },
  {
    eyebrow: 'FORMULARIOS OPERATIVOS',
    title: 'Registra actividades, inspecciones y novedades',
    text: 'Crea formularios digitales para reportes, controles e incidencias, asegurando información estructurada y confiable.',
    image: assets.featureForms,
  },
  {
    eyebrow: 'SUPERVISIÓN EN TIEMPO REAL',
    title: 'Supervisa equipos operativos desde un panel centralizado',
    text: 'Visualiza ubicación, estado y actividad del personal para tomar decisiones rápidas y efectivas.',
    image: assets.featureSupervision,
  },
]

const extraBenefits = [
  'Cronogramas automatizados',
  'Marcadores',
  'Documentación operativa',
  'Historial de posiciones',
  'Métricas en multidashboards',
  'Control de asistencia',
  'Botón de pánico',
  'Órdenes de trabajo',
  'Línea de tiempo operativa',
]

const industries = [
  {
    title: 'Seguridad',
    text: 'Supervisa operaciones de seguridad en tiempo real, controla rondas, accesos y cumplimiento de turnos, y gestiona incidentes con información confiable y trazable.',
    image: assets.industry1,
  },
  {
    title: 'Servicios de Aseo',
    text: 'Gestiona equipos operativos, planifica tareas y supervisa la ejecución de servicios con control de actividades, reportes en terreno y seguimiento continuo.',
    image: assets.industry2,
  },
  {
    title: 'Facilities / Operaciones',
    text: 'Centraliza la gestión de tareas, rutas y personal en instalaciones con visibilidad en tiempo real y trazabilidad completa.',
    image: assets.industry3,
  },
]

const logos = ['Logiplaum', 'Logiplaum', 'Logiplaum', 'Logiplaum']

const faqs = [
  {
    q: '¿Cumple GUARNIC con los requisitos de la Dirección del Trabajo en Chile?',
    a: 'Sí. El sistema fue planteado para cumplir con los requisitos de la Dirección del Trabajo de Chile y ordenar el registro operativo con trazabilidad completa.',
  },
  {
    q: '¿Qué tipos de jornadas laborales se pueden configurar?',
    a: 'Se pueden adaptar turnos, recorridos y cronogramas según el tipo de operación, con reglas configurables y seguimiento continuo.',
  },
  {
    q: '¿Qué reportes normativos genera el sistema?',
    a: 'Permite consolidar asistencia, cumplimiento operativo, incidencias y reportes estructurados para control interno y auditoría.',
  },
  {
    q: '¿Qué diferencia a GUARNIC de otros sistemas?',
    a: 'No se limita al fichaje. Une asistencia, supervisión, formularios, rutas y control operativo en una única capa de gestión.',
  },
]

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.14 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container nav-shell">
        <a className="brand" href="#inicio" aria-label="GUARNIC inicio">
          <img src={assets.logo} alt="Logo GUARNIC" />
          <span>GUARNIC</span>
        </a>

        <nav className={`nav ${open ? 'is-open' : ''}`}>
          {navItems.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <div className="nav-actions mobile-only">
            <a className="button button-secondary" href="#demo" onClick={() => setOpen(false)}>
              Acceso DT
            </a>
            <a className="button button-primary" href="#demo" onClick={() => setOpen(false)}>
              Iniciar sesión
            </a>
          </div>
        </nav>

        <div className="nav-actions desktop-only">
          <a className="button button-secondary" href="#demo">Acceso DT</a>
          <a className="button button-primary" href="#demo">Iniciar sesión</a>
        </div>

        <button
          className={`menu-toggle ${open ? 'is-open' : ''}`}
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero-grid">
        <div className="hero-copy" data-reveal>
          <div className="badge-pill">
            <img src={assets.dtBadge} alt="Dirección del Trabajo" />
            <span>Sistema validado por la Dirección del Trabajo de Chile</span>
          </div>
          <h1>Gestión inteligente de operaciones en terreno</h1>
          <p>
            Optimiza tus operaciones en tiempo real con tecnología avanzada, mejorando eficiencia,
            control y seguridad en terreno.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#demo">Solicitar una Demo</a>
            <a className="button button-secondary" href="#faq">Ingresar</a>
            <a className="button button-secondary" href="#demo">Acceso fiscalización DT</a>
          </div>
        </div>
        <div className="hero-media" data-reveal>
          <div className="hero-image-wrap floating-card">
            <img src={assets.hero} alt="Dashboard y operador GUARNIC" />
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section section-tight">
      <div className="container about-grid">
        <div className="about-image floating-card" data-reveal>
          <img src={assets.about} alt="Vista de producto GUARNIC" />
        </div>
        <div className="about-copy" data-reveal>
          <h2>¿Qué es GUARNIC?</h2>
          <p>
            Guarnic optimiza las operaciones en terreno con una plataforma que permite supervisar
            equipos, controlar tareas y tomar decisiones en tiempo real.
          </p>
          <div className="validated-pill">
            <img src={assets.dtBadge} alt="Dirección del Trabajo" />
            <span>Dirección del Trabajo de Chile</span>
          </div>
          <small>
            Además, está certificado y validado por la Dirección del Trabajo de Chile para el
            registro y control de asistencia laboral.
          </small>
        </div>
      </div>
    </section>
  )
}

function SectionHeader({ title, text, accent = false }) {
  return (
    <div className="section-header" data-reveal>
      <h2 className={accent ? 'accent' : ''}>{title}</h2>
      <p>{text}</p>
    </div>
  )
}

function Challenges() {
  return (
    <section className="section" id="desafios">
      <div className="container">
        <SectionHeader
          title="Desafíos habituales en la gestión de operaciones"
          text="Diversas organizaciones enfrentan obstáculos que limitan la eficiencia operativa, reducen la visibilidad de inconvenientes y dificultan la toma de decisiones oportunas."
        />
        <div className="challenge-grid">
          {challengeItems.map((item, index) => (
            <article className="card challenge-card" key={item.title} data-reveal style={{ transitionDelay: `${index * 80}ms` }}>
              <div className="mini-icon">0{index + 1}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Solutions() {
  return (
    <section className="section" id="soluciones">
      <div className="container narrow">
        <SectionHeader
          title="Cómo resolvemos estos desafíos"
          text="Guarnic optimiza la gestión de operaciones, permitiendo planificar, ejecutar y supervisar equipos operativos con información confiable en tiempo real."
        />

        <div className="feature-list">
          {features.map((feature, index) => (
            <article className="feature-card" key={feature.title} data-reveal style={{ transitionDelay: `${index * 80}ms` }}>
              <div className="feature-copy">
                <span className="eyebrow">{feature.eyebrow}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
                <a href="#demo">Conocer más</a>
              </div>
              <div className="feature-media">
                <img src={feature.image} alt={feature.title} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExtraBenefits() {
  return (
    <section className="section benefits-section">
      <div className="container">
        <SectionHeader title="Eso no es todo" text="¿Por qué usar GUARNIC?" />
        <div className="benefits-grid">
          {extraBenefits.map((benefit, index) => (
            <article className="card benefit-card" key={benefit} data-reveal style={{ transitionDelay: `${index * 50}ms` }}>
              <div className="benefit-dot" />
              <h3>{benefit}</h3>
              <p>
                Funcionalidad pensada para operaciones exigentes, con mejor control, trazabilidad y
                capacidad de respuesta.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Industries() {
  return (
    <section className="section" id="industrias">
      <div className="container">
        <SectionHeader
          title="Soluciones para distintas industrias"
          text="Un sistema flexible que responde a los desafíos particulares de cada industria."
          accent
        />
        <div className="industry-grid">
          {industries.map((industry, index) => (
            <article className="industry-card" key={industry.title} data-reveal style={{ transitionDelay: `${index * 80}ms` }}>
              <div className="industry-image">
                <img src={industry.image} alt={industry.title} />
              </div>
              <h3>{industry.title}</h3>
              <p>{industry.text}</p>
              <a href="#demo">Ver más</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function TrustedBy() {
  return (
    <section className="section trusted-section">
      <div className="container">
        <SectionHeader
          title="Confían en nosotros"
          text="Empresas líderes de distintos sectores respaldan nuestra tecnología para optimizar su operación."
        />
        <div className="logo-marquee" data-reveal>
          <div className="logo-track">
            {[...logos, ...logos].map((logo, index) => (
              <div className="logo-chip" key={`${logo}-${index}`}>{logo}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-grid">
        <div className="faq-copy" data-reveal>
          <h2>Preguntas Frecuentes</h2>
          <p>
            Vamos a ayudarte con algunas de tus preguntas más frecuentes. ¿No pudiste encontrar tu
            respuesta? <a href="#demo">Háblanos</a>
          </p>
        </div>
        <div className="faq-list" data-reveal>
          {faqs.map((item, index) => {
            const open = openIndex === index
            return (
              <div className={`faq-item ${open ? 'is-open' : ''}`} key={item.q}>
                <button className="faq-question" onClick={() => setOpenIndex(open ? -1 : index)}>
                  <span>{item.q}</span>
                  <strong>{open ? '−' : '+'}</strong>
                </button>
                <div className="faq-answer">
                  <p>{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function DemoForm() {
  return (
    <section className="section demo-section" id="demo">
      <div className="container">
        <div className="demo-card" data-reveal>
          <div>
            <h2>Solicita una demo personalizada</h2>
            <p>
              Completa tus datos y te contactaremos para mostrarte cómo GUARNIC se adapta a tu organización.
            </p>
          </div>
          <form className="demo-form">
            <label>
              <span>Nombre y apellido</span>
              <input type="text" placeholder="Ingresa tu nombre y apellido" />
            </label>
            <label>
              <span>E-mail</span>
              <input type="email" placeholder="Ingresa tu e-mail" />
            </label>
            <label>
              <span>Teléfono</span>
              <input type="tel" placeholder="Ingresa tu número de teléfono" />
            </label>
            <button className="button button-primary button-full" type="submit">
              Enviar
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a className="brand footer-brand" href="#inicio">
            <img src={assets.logo} alt="Logo GUARNIC" />
            <span>GUARNIC</span>
          </a>
          <p>Gestión inteligente de equipos en campo y operaciones críticas.</p>
          <div className="socials">
            <a href="#">IG</a>
            <a href="#">IN</a>
            <a href="#">X</a>
          </div>
        </div>

        <div className="footer-links">
          <div>
            <h4>Producto</h4>
            <a href="#soluciones">Funcionalidades principales</a>
            <a href="#soluciones">Funcionalidades avanzadas</a>
            <a href="#industrias">Industrias</a>
          </div>
          <div>
            <h4>Recursos</h4>
            <a href="#faq">Preguntas frecuentes</a>
            <a href="#industrias">Casos de uso</a>
            <a href="#demo">Guías y documentación</a>
          </div>
          <div>
            <h4>Soporte</h4>
            <a href="#demo">Contacto</a>
            <a href="#demo">Solicitar demo</a>
            <a href="#">Legal / Privacidad</a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2025 GUARNIC. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default function App() {
  useReveal()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Challenges />
        <Solutions />
        <ExtraBenefits />
        <Industries />
        <TrustedBy />
        <FAQ />
        <DemoForm />
      </main>
      <Footer />
    </>
  )
}
