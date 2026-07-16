import { useEffect, useRef } from "react";

const contraUrl =
  "https://contra.com/jon_swanson_oqkbgrd5/work?r=jon_swanson_oqkbgrd5";

const contactUrl =
  "https://contra.com/jon_swanson_oqkbgrd5?startInquiry=true";

const projects = [
  {
    number: "01",
    title: "Ana.so",
    category: "Mascot · Brand identity",
    summary:
      "A character-led identity that gives a digital product warmth, personality, and an instantly recognizable voice.",
    image: "/work/ana-so-identity.webp",
    alt: "Complete Ana.so logo and mascot identity presentation",
    width: 1920,
    height: 1080,
    href: "https://contra.com/p/6oOMcbME-anaso-mascot-and-brand-identity?r=jon_swanson_oqkbgrd5",
  },
  {
    number: "02",
    title: "Paws & Palms",
    category: "Brand identity · Website design",
    summary:
      "A warm, premium identity and responsive digital experience that reposition pet care as a trusted vacation service.",
    image: "/work/paws-palms-web.avif",
    alt: "Paws and Palms pet-care website shown on a laptop",
    width: 1100,
    height: 825,
    href: null,
  },
  {
    number: "03",
    title: "Mercury Labs",
    category: "Brand evolution · Medical research",
    summary:
      "A precise, authoritative identity built to carry scientific credibility from digital interfaces to real laboratory environments.",
    image: "/work/mercury-labs.avif",
    alt: "Mercury Labs identity embroidered on a laboratory coat",
    width: 1100,
    height: 629,
    href: null,
  },
  {
    number: "04",
    title: "American Home Core",
    category: "Brand identity · Real estate",
    summary:
      "A confident identity system designed around trust, opportunity, and the high-stakes transition of finding a home.",
    image: "/work/american-home-core.avif",
    alt: "American Home Core identity applied to a metal keychain",
    width: 1100,
    height: 1100,
    href: null,
  },
  {
    number: "05",
    title: "Breakfast Myth",
    category: "Content design · YouTube",
    summary:
      "A curiosity-led thumbnail built to communicate the story in seconds and earn attention in a crowded feed.",
    image: "/work/breakfast-myth-full.webp",
    alt: "Breakfast Myth YouTube thumbnail design",
    width: 1920,
    height: 1088,
    href: "https://contra.com/p/XW6Rekoe-intriguing-you-tube-thumbnail-design-for-breakfast-myth-video?r=jon_swanson_oqkbgrd5",
  },
  {
    number: "06",
    title: '“This is a DOG”',
    category: "Campaign art · AI direction",
    summary:
      "A bold comedy poster designed around immediate recognition, sharp contrast, and a visual joke that lands fast.",
    image: "/work/this-is-a-dog-poster.webp",
    alt: 'Complete vertical artwork for the “This is a DOG” comedy poster',
    width: 1080,
    height: 1620,
    href: "https://contra.com/p/vc6PZUOg-this-is-a-dog-ai-directed-comedy-poster?r=jon_swanson_oqkbgrd5",
  },
];

const services = [
  {
    number: "01",
    title: "Brand identity design",
    lead: "Build a visual identity people understand, remember, and trust.",
    description:
      "Brand strategy and visual identity design for startups and growing businesses that need a distinct position and a practical system built to last.",
    deliverables: [
      "Positioning and creative direction",
      "Logo and identity system",
      "Typography and color",
      "Practical brand guidelines",
    ],
  },
  {
    number: "02",
    title: "Website design & development",
    lead: "Turn your brand into a clear, credible website that brings in clients.",
    description:
      "Marketing website strategy, UX design, and responsive React development that explain your value quickly and make the next step obvious.",
    deliverables: [
      "Site strategy and content hierarchy",
      "Responsive UX and visual design",
      "React implementation",
      "Technical SEO foundation",
    ],
  },
  {
    number: "03",
    title: "Creative direction & campaigns",
    lead: "Keep every expression of the brand moving in one direction.",
    description:
      "Ongoing or project-based creative direction for product launches, marketing campaigns, content, and the design systems your team uses every day.",
    deliverables: [
      "Launch and campaign concepts",
      "Content design systems",
      "Art direction",
      "Production-ready brand assets",
    ],
  },
];

const process = [
  {
    number: "01",
    title: "Clarify",
    text: "We define the audience, business goal, competitive space, and the perception your brand needs to create.",
  },
  {
    number: "02",
    title: "Create",
    text: "I develop a focused direction, build the core system, and refine it with clear decisions instead of endless options.",
  },
  {
    number: "03",
    title: "Activate",
    text: "The identity is carried into the assets, website, and guidance your team needs to launch with confidence.",
  },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function App() {
  const cursorFieldRef = useRef<HTMLDivElement>(null);
  const scaffoldRef = useRef<HTMLDivElement>(null);
  const floatingContactRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const field = cursorFieldRef.current;
    const scaffold = scaffoldRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    if (!field || !scaffold || reducedMotion.matches || coarsePointer.matches) return;

    let frame = 0;
    let settleTimer = 0;
    let latestEvent: PointerEvent | null = null;
    let activeTarget: HTMLElement | null = null;
    let activeGridSize = 38;
    let previousX = window.innerWidth * 0.72;
    let previousY = window.innerHeight * 0.32;
    let previousTime = performance.now();
    const moveField = (event: PointerEvent) => {
      latestEvent = event;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const event = latestEvent;
        if (!event) return;
        const now = performance.now();
        const distance = Math.hypot(event.clientX - previousX, event.clientY - previousY);
        const speed = distance / Math.max(now - previousTime, 16);
        const hovered = event.target instanceof Element
          ? event.target.closest<HTMLElement>("[data-scaffold]")
          : null;
        let gridSize = Math.max(32, 38 - Math.min(speed * 1.5, 6));

        if (hovered && hovered !== activeTarget) {
          const rect = hovered.getBoundingClientRect();
          activeGridSize = 36;
          activeTarget = hovered;
          field.classList.add("is-aligned");
          scaffold.classList.add("is-visible");
          scaffold.style.setProperty("--scaffold-x", `${rect.left}px`);
          scaffold.style.setProperty("--scaffold-y", `${rect.top}px`);
          scaffold.style.setProperty("--scaffold-width", `${rect.width}px`);
          scaffold.style.setProperty("--scaffold-height", `${rect.height}px`);
        } else if (!hovered && activeTarget) {
          activeTarget = null;
          field.classList.remove("is-aligned");
          scaffold.classList.remove("is-visible");
        }

        if (activeTarget) gridSize = activeGridSize;

        field.style.setProperty("--cursor-x", `${event.clientX}px`);
        field.style.setProperty("--cursor-y", `${event.clientY}px`);
        field.style.setProperty("--grid-size", `${gridSize}px`);
        field.style.setProperty("--field-scale", `${1 + Math.min(speed * 0.012, 0.06)}`);

        previousX = event.clientX;
        previousY = event.clientY;
        previousTime = now;

        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          if (!field.classList.contains("is-aligned")) {
            field.style.setProperty("--grid-size", "38px");
          }
          field.style.setProperty("--field-scale", "1");
        }, 140);
      });
    };

    const clearAlignment = () => {
      activeTarget = null;
      field.classList.remove("is-aligned");
      scaffold.classList.remove("is-visible");
    };

    window.addEventListener("pointermove", moveField, { passive: true });
    window.addEventListener("scroll", clearAlignment, { passive: true });
    return () => {
      window.removeEventListener("pointermove", moveField);
      window.removeEventListener("scroll", clearAlignment);
      if (frame) cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
    };
  }, []);

  useEffect(() => {
    const contactLink = floatingContactRef.current;
    const hero = document.getElementById("top");
    const contact = document.getElementById("contact");
    if (!contactLink || !hero || !contact || !("IntersectionObserver" in window)) return;

    const visibleSections = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleSections.add(entry.target);
        else visibleSections.delete(entry.target);
      });
      contactLink.classList.toggle("is-prominent", visibleSections.size > 0);
    }, { threshold: 0.16 });

    observer.observe(hero);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="ambient-bands" aria-hidden="true" />
      <div className="cursor-field" ref={cursorFieldRef} aria-hidden="true" />
      <div className="grid-scaffold" ref={scaffoldRef} aria-hidden="true" />

      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <a className="brand-lockup" href="#top" aria-label="Jonathan Swanson — home">
          <span className="brand-monogram" aria-hidden="true">JS</span>
          <span className="brand-name">
            Jonathan Swanson
            <small>Brand identity & web design</small>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href="#about">About</a>
        </nav>

      </header>

      <main id="main-content">
        <section className="hero page-shell" id="top" aria-labelledby="hero-title">
          <div className="hero-copy" data-scaffold>
            <p className="kicker">
              <span className="status-dot" aria-hidden="true" />
              Seattle brand identity & web designer
            </p>
            <h1 id="hero-title">
              Brand identity and{" "}
              <span>web design that builds trust.</span>
            </h1>
            <div className="hero-lead-layer">
              <span className="hero-lead-backdrop" aria-hidden="true" />
              <p className="hero-lead">
                I’m Jonathan Swanson, an independent designer in Seattle. I create
                brand identity systems, marketing websites, and creative direction
                for startups and growing businesses working locally and worldwide.
              </p>
            </div>
          </div>

          <div className="hero-city" aria-hidden="true">
            <img
              src="/work/seattle-skyline.webp"
              alt=""
              width="2172"
              height="652"
              decoding="async"
            />
          </div>

          <figure className="hero-portrait">
            <img
              src="/work/jonathan-hero-cutout.webp"
              alt="Stylized black-and-white portrait of Jonathan Swanson"
              width="1003"
              height="1568"
              fetchPriority="high"
              decoding="async"
            />
          </figure>

        </section>

        <section className="proof-strip" aria-label="Contra profile highlights">
          <div className="rating-proof">
            <span className="rating-stars" aria-label="Five out of five stars">★★★★★</span>
            <strong>5.0 / 5</strong>
            <span>Five-star client rating</span>
          </div>
          <div><strong>3×</strong><span>Hired on Contra</span></div>
          <div><strong>$1k+</strong><span>Verified earnings</span></div>
          <p>Strategy, identity, and web—built as one clear system.</p>
        </section>

        <section className="services page-shell" id="services" aria-labelledby="services-title">
          <header className="section-heading">
            <p className="section-label">Services</p>
            <h2 id="services-title">Brand identity, web design, and creative direction services.</h2>
            <p>
              Hire me for a complete brand and website system or for the focused
              design service that will create the most momentum right now.
            </p>
          </header>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number} data-scaffold>
                <div className="service-number">{service.number}</div>
                <h3>{service.title}</h3>
                <strong>{service.lead}</strong>
                <p>{service.description}</p>
                <ul>
                  {service.deliverables.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="visual-reel" aria-labelledby="visual-reel-title">
          <div className="page-shell">
            <header className="visual-reel-heading">
              <div>
                <p className="section-label">Inside the work</p>
                <h2 id="visual-reel-title">Visual identity design in real applications.</h2>
              </div>
              <p>
                See identity systems move across physical touchpoints, responsive
                websites, campaigns, and creative production—always at their complete proportions.
              </p>
            </header>

            <div className="visual-reel-grid">
              <figure data-scaffold>
                <img src="/work/american-home-core.avif" alt="American Home Core identity applied to a metal keychain" width="1100" height="1100" loading="lazy" />
                <figcaption><span>American Home Core</span><span>Real estate identity</span></figcaption>
              </figure>
              <figure data-scaffold>
                <img src="/work/mercury-labs.avif" alt="Mercury Labs identity embroidered on a laboratory coat" width="1100" height="629" loading="lazy" />
                <figcaption><span>Mercury Labs</span><span>Brand evolution</span></figcaption>
              </figure>
              <figure data-scaffold>
                <img src="/work/paws-palms-brand.avif" alt="Paws and Palms identity printed on a canvas tote" width="1100" height="825" loading="lazy" />
                <figcaption><span>Paws &amp; Palms</span><span>Brand application</span></figcaption>
              </figure>
              <figure data-scaffold>
                <img src="/work/divinity-brand.avif" alt="Divinity luxury apparel monogram applied to a phone case" width="1100" height="1131" loading="lazy" />
                <figcaption><span>Divinity</span><span>Luxury identity</span></figcaption>
              </figure>
              <figure data-scaffold>
                <img src="/work/paws-palms-web.avif" alt="Paws and Palms responsive website shown on a laptop" width="1100" height="825" loading="lazy" />
                <figcaption><span>Paws &amp; Palms</span><span>Website design</span></figcaption>
              </figure>
              <figure data-scaffold>
                <img src="/work/this-is-a-dog-process.webp" alt="Creative production interface for the This is a DOG campaign artwork" width="1900" height="908" loading="lazy" />
                <figcaption><span>This is a DOG</span><span>Creative process</span></figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="work" id="work" aria-labelledby="work-title">
          <div className="page-shell">
            <header className="section-heading section-heading--work">
              <div>
                <p className="section-label">Selected work</p>
                <h2 id="work-title">Brand identity, website, and campaign design work.</h2>
              </div>
              <p>
                Explore identity systems across real estate, healthcare, technology,
                pet care, content, and culture. Linked case studies open directly on Contra.
              </p>
            </header>

            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number} data-scaffold>
                  {project.href ? <a href={project.href} target="_blank" rel="noreferrer" aria-label={`Open the ${project.title} case study on Contra`}>
                    <figure>
                      <img
                        src={project.image}
                        alt={project.alt}
                        width={project.width}
                        height={project.height}
                        loading="lazy"
                      />
                      <figcaption>
                        <span>{project.number}</span>
                        <span>Open case study <Arrow /></span>
                      </figcaption>
                    </figure>
                    <div className="project-copy">
                      <p>{project.category}</p>
                      <h3>{project.title}</h3>
                      <span>{project.summary}</span>
                    </div>
                  </a> : <div className="project-preview">
                    <figure>
                      <img src={project.image} alt={project.alt} width={project.width} height={project.height} loading="lazy" />
                      <figcaption><span>{project.number}</span><span>Selected application</span></figcaption>
                    </figure>
                    <div className="project-copy">
                      <p>{project.category}</p><h3>{project.title}</h3><span>{project.summary}</span>
                    </div>
                  </div>}
                </article>
              ))}
            </div>

            <div className="archive-link">
              <a href={contraUrl} target="_blank" rel="noreferrer">
                View the complete portfolio on Contra <Arrow />
              </a>
            </div>
          </div>
        </section>

        <section className="process page-shell" id="process" aria-labelledby="process-title">
          <header className="section-heading section-heading--process">
            <p className="section-label">Brand design process</p>
            <h2 id="process-title">A practical design process from strategy to launch.</h2>
          </header>

          <div className="studio-composition studio-composition--wide" aria-hidden="true">
            <span className="geo geo--arc" />
            <span className="geo geo--disc" />
            <span className="geo geo--half" />
            <span className="geo geo--grid" />
            <span className="geo geo--rule" />
          </div>

          <div className="process-list">
            {process.map((step) => (
              <article key={step.number} data-scaffold>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>

          <div className="process-confidence" data-scaffold>
            <p className="section-label">Built for a confident launch</p>
            <article>
              <strong>Direct collaboration</strong>
              <span>You work with me from the first conversation through final delivery.</span>
            </article>
            <article>
              <strong>Clear decisions</strong>
              <span>Focused milestones keep feedback useful and the project moving.</span>
            </article>
            <article>
              <strong>Ready to use</strong>
              <span>Files, systems, and guidance are organized for launch and continued growth.</span>
            </article>
          </div>
        </section>

        <section className="about page-shell" id="about" aria-labelledby="about-title">
          <div className="about-heading">
            <p className="section-label">About</p>
            <h2 id="about-title">A Seattle brand designer for businesses ready to grow.</h2>
            <div className="studio-composition studio-composition--stack" aria-hidden="true">
              <span className="geo geo--block" />
              <span className="geo geo--sun" />
              <span className="geo geo--orbit" />
              <span className="geo geo--mesh" />
            </div>
          </div>

          <div className="about-content" data-scaffold>
            <div className="profile-row">
              <img
                src="/work/jonathan-swanson.avif"
                alt="Jonathan Swanson, brand identity and web designer"
                width="256"
                height="256"
                loading="lazy"
              />
              <div>
                <strong>Jonathan Swanson</strong>
                <span>Brand identity & web designer</span>
                <span>Seattle, WA · Working worldwide</span>
              </div>
            </div>
            <p>
              I provide independent brand identity design, website design, and
              creative direction for founders and teams that have outgrown how
              they look—or want the right visual foundation before they scale.
            </p>
            <p>
              My work turns business strategy into a useful visual system: brand
              identity, website, content, and guidelines that all tell the same story.
            </p>
            <a className="text-link" href="#work">
              Explore selected design work <span aria-hidden="true">↑</span>
            </a>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="page-shell contact-inner" data-scaffold>
            <p className="section-label">Hire a brand designer</p>
            <h2 id="contact-title">Need a brand identity or marketing website?</h2>
            <div className="contact-copy">
              <p>
                Share what you’re building and what needs to change. Start a project
                through Contra for brand identity, web design, or creative direction.
              </p>
              <ul className="contact-assurances" aria-label="What happens next">
                <li>No polished brief required</li>
                <li>Clear scope before work begins</li>
                <li>Direct collaboration throughout</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner page-shell">
          <a className="brand-lockup" href="#top" aria-label="Back to top">
            <span className="brand-monogram" aria-hidden="true">JS</span>
            <span className="brand-name">Jonathan Swanson</span>
          </a>
          <p>Seattle brand identity design, creative direction, and marketing websites.</p>
          <div>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>

      <a
        className="floating-contact is-prominent"
        ref={floatingContactRef}
        href={contactUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact Jonathan Swanson through Contra"
      >
        <span>
          <strong>Contact me</strong>
          <small>5.0★ rating · Start on Contra</small>
        </span>
        <Arrow />
      </a>
    </>
  );
}
