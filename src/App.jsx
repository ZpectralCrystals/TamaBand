const navItems = [
  { label: "Inicio", href: "#inicio", active: true },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Repertorio", href: "#repertorio" },
  { label: "Contacto", href: "#contacto" },
];

const services = [
  {
    icon: "♪",
    title: "Banda base para artistas solistas",
    text: "Acompañamiento musical en vivo para cantantes y solistas de anime songs, anison y J-rock.",
  },
  {
    icon: "★",
    title: "Presentaciones temáticas",
    text: "Shows con identidad visual y sonora inspirados en universo anime y escena japonesa.",
  },
  {
    icon: "◉",
    title: "Soporte musical profesional",
    text: "Ensayos, arreglos y ejecución en vivo con base sólida, dinámica y de alto impacto.",
  },
];

const repertoire = [
  "Openings anime",
  "J-Rock",
  "Anison clásico",
  "Power ballads",
  "Eventos temáticos",
  "Sets personalizados",
];

const contacts = [
  { icon: "✉", text: "contacto@tamaband.com" },
  { icon: "☎", text: "+51 999 999 999" },
  { icon: "⌖", text: "Lima, Perú" },
];

const socials = ["f", "◎", "▶", "♪"];

function Equalizer() {
  return (
    <div className="equalizer" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

function ArtCrop({ className, alt }) {
  return <img className={`art-crop ${className}`} src="/assets/reference-page.png" alt={alt} />;
}

export default function App() {
  return (
    <div className="app-shell">
      <div className="noise-layer" aria-hidden="true" />

      <main className="page-frame">
        <header className="site-header">
          <a className="brand" href="#inicio" aria-label="Tama Band">
            <img src="/assets/tamaband.jpeg" alt="Logo Tama Band" className="brand-logo" />
          </a>

          <nav className="site-nav" aria-label="Principal">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className={item.active ? "is-active" : ""}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-deco" aria-hidden="true">
            <span className="bolt">ϟ</span>
            <Equalizer />
          </div>
        </header>

        <section className="hero" id="inicio">
          <div className="hero-copy">
            <div className="hero-logo-panel">
              <div className="ring ring-a" />
              <div className="ring ring-b" />
              <img src="/assets/tamaband.jpeg" alt="Tama Band J-Music y Anison" className="hero-logo" />
              <div className="spark spark-a" />
              <div className="spark spark-b" />
              <div className="spark spark-c" />
            </div>

            <h1>Tama Band</h1>
            <p className="hero-subtitle">J-Music y Anison</p>
            <p className="hero-text">
              La energía musical que impulsa a artistas solistas del mundo anime y J-rock. Creamos
              bases en vivo con fuerza, precisión y una puesta en escena que conecta con el público.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#contacto">
                <span>⚡</span>
                Contáctanos
              </a>
              <a className="btn btn-secondary" href="#servicios">
                Ver servicios
              </a>
            </div>
          </div>

          <div className="hero-stage" aria-label="Show anime rock en vivo">
            <ArtCrop className="stage-image" alt="Concierto anime neon" />
            <div className="stage-overlay" />
            <div className="stage-sign sign-left">アニソン</div>
            <div className="stage-sign sign-right">Jロック</div>
            <div className="beam beam-a" />
            <div className="beam beam-b" />
            <div className="beam beam-c" />
          </div>
        </section>

        <section className="services-section" id="servicios">
          <div className="section-head">
            <span className="head-line" />
            <h2>Nuestros servicios</h2>
            <span className="head-line" />
          </div>

          <div className="cards-grid">
            {services.map((service) => (
              <article key={service.title} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <div id="repertorio" className="anchor-block" aria-hidden="true" />

        <section className="repertoire-strip" aria-label="Repertorio">
          {repertoire.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </section>

        <section className="about-section" id="nosotros">
          <div className="about-copy">
            <h2>Nosotros</h2>
            <p>
              Somos trío musical especializado en acompañar a artistas solistas, creando base en
              vivo sólida, energética y profesional dentro de mundo anime y J-rock. Fusionamos
              pasión, experiencia y presencia escénica para convertir cada presentación en
              experiencia vibrante y memorable.
            </p>
            <p className="about-highlight">
              Pasión por anime, potencia en escena y sonido que eleva cada interpretación.
            </p>
          </div>

          <div className="about-art-card">
            <ArtCrop className="about-image" alt="Trío musical anime" />
            <div className="about-glow" />
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="contact-panel">
            <div className="contact-copy">
              <h2>Hablemos de tu próximo show</h2>
              <p>Disponible para eventos, festivales, colaboraciones y presentaciones en vivo.</p>

              <div className="contact-list">
                {contacts.map((item) => (
                  <div key={item.text}>
                    <span>{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
            </div>

            <div className="contact-mascot">
              <img className="mascot-image" src="/assets/tamaband.jpeg" alt="Mascota neon Tama Band" />
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <p>Tama Band · J-Music y Anison</p>
          <div className="social-list" aria-label="Redes sociales">
            {socials.map((item) => (
              <a key={item} href="#inicio" aria-label={`Red ${item}`}>
                {item}
              </a>
            ))}
          </div>
        </footer>
      </main>
    </div>
  );
}
