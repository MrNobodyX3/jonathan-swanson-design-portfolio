const contraUrl =
  "https://contra.com/jon_swanson_oqkbgrd5/work?r=jon_swanson_oqkbgrd5";

const projects = [
  {
    number: "01",
    title: "Paws & Palms",
    type: "Brand identity · Strategy",
    description:
      "Turning pet care into a premium hospitality brand with a warm, confident identity built around trust.",
    image: "/work/paws-palms-brand.avif",
    alt: "Paws & Palms identity applied to a canvas bag",
    className: "project-card--large project-card--coral",
  },
  {
    number: "02",
    title: "Paws & Palms Digital",
    type: "Web design · React",
    description:
      "A living, mobile-first booking experience designed to make complex pet care feel effortless.",
    image: "/work/paws-palms-web.avif",
    alt: "Paws & Palms website displayed on a laptop",
    className: "project-card--tall project-card--cream",
  },
  {
    number: "03",
    title: "American Home Core",
    type: "Brand identity · Real estate",
    description:
      "An authoritative identity system built around a simple door-of-opportunity idea.",
    image: "/work/american-home-core.avif",
    alt: "American Home Core logo applied to a metal keyring",
    className: "project-card--square project-card--blue",
  },
  {
    number: "04",
    title: "Mercury Labs",
    type: "Brand evolution · Research",
    description:
      "Scientific precision meets forward motion in a scalable identity for an ambitious medical research team.",
    image: "/work/mercury-labs.avif",
    alt: "Mercury Labs identity embroidered on a white lab coat",
    className: "project-card--wide project-card--ivory",
  },
  {
    number: "05",
    title: "Divinity",
    type: "Logo design · Luxury apparel",
    description:
      "A timeless mark shaped by the movement of clock hands and the value of a well-lived moment.",
    image: "/work/divinity-brand.avif",
    alt: "Divinity luxury apparel monogram on a green phone case",
    className: "project-card--square project-card--moss",
  },
  {
    number: "06",
    title: "Quinto Games",
    type: "Brand redesign · Gaming",
    description:
      "A playful, expressive world built to give an independent game studio a sharper presence.",
    image: "/work/quinto-games.avif",
    alt: "Quinto Games brand identity presentation",
    className: "project-card--wide project-card--ink",
  },
];

const services = [
  {
    number: "01",
    title: "Brand strategy",
    description:
      "Positioning, audience clarity, naming, and a visual direction that gives every design decision a reason.",
  },
  {
    number: "02",
    title: "Identity systems",
    description:
      "Distinctive logos, typography, color, art direction, and guidelines designed to stay coherent as you grow.",
  },
  {
    number: "03",
    title: "Marketing websites",
    description:
      "Smooth, responsive sites that carry the identity into a focused digital experience built to convert.",
  },
];

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Jonathan Swanson — home">
          <span className="wordmark-mark" aria-hidden="true">
            JS
          </span>
          <span>Jonathan Swanson</span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </nav>

        <a
          className="button button--compact"
          href={contraUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Start a project with Jonathan on Contra (opens in a new tab)"
        >
          Start on Contra <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              Brand & digital designer · Seattle
            </p>
            <h1 id="hero-title">
              Brand identities
              <span>built for the room</span>
              <span className="hero-line-accent">you’re entering.</span>
            </h1>
            <div className="hero-intro">
              <p>
                I help ambitious teams become unmistakable through strategy,
                identity systems, and conversion-minded websites.
              </p>
              <div className="hero-actions">
                <a
                  className="button button--primary"
                  href={contraUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Tell me about your project <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link" href="#work">
                  Explore selected work <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>

          <div className="hero-art" aria-label="A selection of Jonathan’s brand work">
            <div className="orb orb--hero" aria-hidden="true" />
            <div className="art-card art-card--back">
              <span className="art-label">Brand system</span>
              <img
                src="/work/american-home-core.avif"
                alt="American Home Core identity on a keyring"
              />
            </div>
            <div className="art-card art-card--front">
              <span className="art-label">Selected work · 2026</span>
              <img
                src="/work/paws-palms-brand.avif"
                alt="Paws & Palms brand identity on a canvas bag"
              />
            </div>
            <div className="art-note art-note--top" aria-hidden="true">
              <span>Ideas</span>
              <span>with intent</span>
            </div>
            <div className="art-note art-note--bottom" aria-hidden="true">
              <span>Identity</span>
              <span>that moves</span>
            </div>
          </div>

          <div className="hero-proof" aria-label="Contra profile highlights">
            <div>
              <strong>5.00</strong>
              <span>client rating</span>
            </div>
            <div>
              <strong>3×</strong>
              <span>hired on Contra</span>
            </div>
            <div>
              <strong>$1k+</strong>
              <span>verified earnings</span>
            </div>
            <p>
              Bold enough to be remembered.
              <br /> Clear enough to be trusted.
            </p>
          </div>
        </section>

        <section className="capability-band" aria-label="Design capabilities">
          <span>Brand strategy</span>
          <span>Visual identity</span>
          <span>Logo design</span>
          <span>Web design</span>
          <span>Creative direction</span>
        </section>

        <section className="work-section section-shell" id="work" aria-labelledby="work-title">
          <header className="section-header">
            <div>
              <p className="eyebrow">Selected work · 2024—2026</p>
              <h2 id="work-title">Systems made to live in the real world.</h2>
            </div>
            <p>
              From pet-care hospitality to medical research, every project starts
              with the same question: what should people feel before they read a word?
            </p>
          </header>

          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.className}`} key={project.title}>
                <a
                  href={contraUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} and more work on Contra`}
                >
                  <figure className="project-visual">
                    <img src={project.image} alt={project.alt} loading="lazy" />
                    <figcaption>
                      <span>{project.number}</span>
                      <span>View on Contra ↗</span>
                    </figcaption>
                  </figure>
                  <div className="project-copy">
                    <p>{project.type}</p>
                    <h3>{project.title}</h3>
                    <span>{project.description}</span>
                  </div>
                </a>
              </article>
            ))}
          </div>

          <div className="section-end-link">
            <a className="text-link text-link--large" href={contraUrl} target="_blank" rel="noreferrer">
              See the full archive on Contra <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="services-section" id="services" aria-labelledby="services-title">
          <div className="section-shell">
            <header className="section-header section-header--light">
              <div>
                <p className="eyebrow">Ways to work together</p>
                <h2 id="services-title">One idea. A complete visual world.</h2>
              </div>
              <p>
                I partner with founders and teams who have outgrown how they look—or
                are ready to get it right from day one.
              </p>
            </header>

            <div className="service-list">
              {services.map((service) => (
                <article className="service-row" key={service.number}>
                  <span>{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>

            <div className="service-cta">
              <p>Have a launch, rebrand, or website in mind?</p>
              <a className="button button--light" href={contraUrl} target="_blank" rel="noreferrer">
                Check availability on Contra <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="about-section section-shell" id="about" aria-labelledby="about-title">
          <div className="about-portrait">
            <div className="portrait-frame">
              <img
                src="/work/jonathan-swanson.avif"
                alt="Jonathan Swanson, brand identity and logo designer"
                loading="lazy"
              />
            </div>
            <p>
              Jonathan Swanson
              <span>Independent designer · Seattle</span>
            </p>
          </div>

          <div className="about-copy">
            <p className="eyebrow">A little context</p>
            <h2 id="about-title">
              Design is how a good idea learns to carry itself.
            </h2>
            <div className="about-columns">
              <p>
                I build complete visual identities for brands with somewhere to go.
                That can mean a luxury apparel line, a medical research lab, an
                independent game studio, or the next company no one has heard of—yet.
              </p>
              <p>
                My work brings strategy and craft into the same room: logo, type,
                color, guidelines, and the digital experience that puts the system to
                work. The result is distinct, useful, and ready to grow.
              </p>
            </div>
            <div className="about-meta">
              <span>Brand Designer</span>
              <span>Logo Designer</span>
              <span>Web Designer</span>
              <span>React Developer</span>
            </div>
          </div>
        </section>

        <section className="contact-section" aria-labelledby="contact-title">
          <div className="orb orb--contact" aria-hidden="true" />
          <p className="eyebrow">Let’s make the next version unmistakable.</p>
          <h2 id="contact-title">Ready to belong in the room?</h2>
          <p>
            Share what you’re building, what is changing, and where you want the
            brand to go. We’ll take it from there on Contra.
          </p>
          <a className="contact-link" href={contraUrl} target="_blank" rel="noreferrer">
            Start a project <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#top" aria-label="Back to top">
          <span className="wordmark-mark" aria-hidden="true">JS</span>
          <span>Jonathan Swanson</span>
        </a>
        <p>Brand identity, logo, and web design from Seattle to anywhere.</p>
        <div>
          <a href={contraUrl} target="_blank" rel="noreferrer">Contra ↗</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      <a
        className="mobile-contact"
        href={contraUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Start a project on Contra"
      >
        Start on Contra <span aria-hidden="true">↗</span>
      </a>

    </>
  );
}
