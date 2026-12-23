import { useEffect, useMemo, useRef, useState } from "react";
import {
  bookingUrl,
  contraUrl,
  projectCategories,
  projects,
  proofMetrics,
  serviceCategories,
  services,
  testimonial,
} from "./data/portfolio";
import type { ProjectCategory, ServiceCategory } from "./data/portfolio";

type ProjectFilter = "All" | ProjectCategory;
type ServiceFilter = "All" | ServiceCategory;

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function ContraHireMeButton() {
  useEffect(() => {
    if (document.getElementById("contra-hire-me-sdk")) return;

    const script = document.createElement("script");
    script.id = "contra-hire-me-sdk";
    script.async = true;
    script.src = "https://contra.com/static/embed/sdk.js";
    script.charset = "utf-8";
    document.body.appendChild(script);
  }, []);

  return (
    <div
      className="contra-hire-me-button"
      data-analyticsuserid="5d036abb-0eec-4b66-9a3a-9a7655c50202"
      data-theme="light"
      data-username="jon_swanson_oqkbgrd5"
    />
  );
}

export default function App() {
  const cursorFieldRef = useRef<HTMLDivElement>(null);
  const scaffoldRef = useRef<HTMLDivElement>(null);
  const floatingContactRef = useRef<HTMLDivElement>(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeServiceTab, setActiveServiceTab] = useState<ServiceFilter>("All");
  const [activeWorkTab, setActiveWorkTab] = useState<ProjectFilter>("All");

  const serviceTabs = useMemo(() => {
    const counts = new Map<ServiceCategory, number>();
    for (const s of services) {
      counts.set(s.category, (counts.get(s.category) ?? 0) + 1);
    }
    return [
      { id: "All" as const, label: "All", count: services.length },
      ...serviceCategories.map((category) => ({
        id: category,
        label: category,
        count: counts.get(category) ?? 0,
      })),
    ];
  }, []);

  const filteredServices = useMemo(() => {
    if (activeServiceTab === "All") return services;
    return services.filter((s) => s.category === activeServiceTab);
  }, [activeServiceTab]);

  const workTabs = useMemo(() => {
    const counts = new Map<ProjectCategory, number>();
    for (const p of projects) {
      counts.set(p.filterCategory, (counts.get(p.filterCategory) ?? 0) + 1);
    }
    return [
      { id: "All" as const, label: "All", count: projects.length },
      ...projectCategories.map((category) => ({
        id: category,
        label: category,
        count: counts.get(category) ?? 0,
      })),
    ];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeWorkTab === "All") return projects;
    return projects.filter((p) => p.filterCategory === activeWorkTab);
  }, [activeWorkTab]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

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
        const ev = latestEvent;
        if (!ev) return;
        const now = performance.now();
        const distance = Math.hypot(ev.clientX - previousX, ev.clientY - previousY);
        const speed = distance / Math.max(now - previousTime, 16);
        const hovered =
          ev.target instanceof Element
            ? ev.target.closest<HTMLElement>("[data-scaffold]")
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

        field.style.setProperty("--cursor-x", `${ev.clientX}px`);
        field.style.setProperty("--cursor-y", `${ev.clientY}px`);
        field.style.setProperty("--grid-size", `${gridSize}px`);
        field.style.setProperty("--field-scale", `${1 + Math.min(speed * 0.012, 0.06)}`);

        previousX = ev.clientX;
        previousY = ev.clientY;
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
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleSections.add(entry.target);
          else visibleSections.delete(entry.target);
        });
        contactLink.classList.toggle("is-prominent", visibleSections.size > 0);
      },
      { threshold: 0.12 },
    );

    observer.observe(hero);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const contactLink = floatingContactRef.current;
    const footer = document.querySelector<HTMLElement>(".site-footer");
    const contactInner = document.querySelector<HTMLElement>(".contact-inner");
    if (!contactLink || !footer) return;

    let frame = 0;
    const updateBottom = () => {
      frame = 0;
      const footerRect = footer.getBoundingClientRect();
      const footerOverlap = Math.max(0, window.innerHeight - footerRect.top);
      const bottomOffset = 20 + footerOverlap;
      contactLink.style.setProperty("--floating-bottom", `${bottomOffset}px`);

      const buttonHeight = contactLink.offsetHeight || 52;
      const buttonTop = window.innerHeight - bottomOffset - buttonHeight;
      const hasClearSpace = contactInner
        ? contactInner.getBoundingClientRect().bottom + 12 <= buttonTop
        : false;
      contactLink.classList.toggle("is-docked", hasClearSpace);
      if (hasClearSpace) {
        contactLink.classList.remove("is-bouncing");
      }
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(updateBottom);
    };

    updateBottom();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const callToAction = floatingContactRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!callToAction || reducedMotion.matches) return;

    let timer = 0;
    const scheduleBounce = () => {
      const delay = 5000 + Math.random() * 10000;
      timer = window.setTimeout(() => {
        if (!callToAction.classList.contains("is-docked")) {
          callToAction.classList.remove("is-bouncing");
          void callToAction.offsetWidth;
          callToAction.classList.add("is-bouncing");
        }
        scheduleBounce();
      }, delay);
    };

    scheduleBounce();
    return () => window.clearTimeout(timer);
  }, []);

  const navItems = [
    { href: "#services", label: "Services" },
    { href: "#work", label: "Work" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <>
      <div className="ambient-bands" aria-hidden="true" />
      <div className="cursor-field" ref={cursorFieldRef} aria-hidden="true" />
      <div className="grid-scaffold" ref={scaffoldRef} aria-hidden="true" />

      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <a className="brand-lockup" href="#top" aria-label="Jonathan Swanson, home">
          <span className="brand-name">
            Jonathan Swanson
            <small>Brand identity &amp; web design</small>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <span className="hamburger-lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="mobile-menu-label">{mobileMenuOpen ? "Close" : "Menu"}</span>
        </button>

        {mobileMenuOpen ? (
          <nav
            id="mobile-nav-drawer"
            className="mobile-nav-drawer"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              className="mobile-nav-cta"
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book a Free Intro Call <Arrow />
            </a>
          </nav>
        ) : null}
      </header>

      {mobileMenuOpen ? (
        <div
          className="mobile-nav-backdrop"
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
        />
      ) : null}

      <main id="main-content">
        <section className="hero page-shell" id="top" aria-labelledby="hero-title">
          <div className="hero-copy" data-scaffold>
            <p className="kicker">
              <span className="status-dot" aria-hidden="true" />
              Seattle brand identity &amp; web designer
            </p>
            <h1 id="hero-title">
              Brand identity and{" "}
              <span>web design that builds trust.</span>
            </h1>
            <div className="hero-lead-layer">
              <span className="hero-lead-backdrop" aria-hidden="true" />
              <p className="hero-lead">
                I’m Jonathan Swanson, an independent designer in Seattle. I create
                brand identity systems, React websites, and interactive UI
                for startups and growing businesses locally and worldwide.
              </p>
            </div>
            <div className="hero-actions">
              <a
                className="primary-button hero-cta-primary"
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
              >
                Book a Free Intro Call <Arrow />
              </a>
              <a className="secondary-button hero-cta-secondary" href="#work">
                View Selected Work
              </a>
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

        <section className="proof-strip" aria-label="Studio credentials and highlights">
          {proofMetrics.map((metric, index) =>
            index === 0 ? (
              <div className="rating-proof" key={metric.value}>
                <span className="rating-stars" aria-label="Five out of five stars">
                  <span aria-hidden="true">★</span>
                  <span aria-hidden="true">★</span>
                  <span aria-hidden="true">★</span>
                  <span aria-hidden="true">★</span>
                  <span aria-hidden="true">★</span>
                </span>
                <div className="rating-detail">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              </div>
            ) : (
              <div className="proof-metric" key={metric.value}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ),
          )}
        </section>

        <section className="services page-shell" id="services" aria-labelledby="services-title">
          <header className="section-heading">
            <p className="section-label">Services</p>
            <h2 id="services-title">Clear packages, fixed prices.</h2>
            <p>
              Pick a package or send a quick brief. Transparent pricing, fast
              turnarounds, no surprises.
            </p>
          </header>

          <div
            className="filter-tabs"
            role="tablist"
            aria-label="Filter services by job type"
          >
            {serviceTabs.map((tab) => {
              const isSelected = activeServiceTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`service-tab-${tab.id.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="services-panel"
                  className={`filter-tab${isSelected ? " is-active" : ""}`}
                  onClick={() => setActiveServiceTab(tab.id)}
                >
                  <span>{tab.label}</span>
                  <span className="filter-tab-count">{tab.count}</span>
                </button>
              );
            })}
          </div>

          <div
            id="services-panel"
            key={activeServiceTab}
            role="tabpanel"
            aria-labelledby={`service-tab-${activeServiceTab.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            className="service-grid"
          >
            {filteredServices.map((service, index) => (
              <article
                className={`service-card${service.featured ? " service-card--featured" : ""}`}
                key={service.number}
                style={{ animationDelay: `${index * 45}ms` }}
                data-scaffold
              >
                <div className="service-card-topline">
                  <span className="service-category-pill">
                    <span className="service-category-dot" aria-hidden="true" />
                    {service.label ?? service.category}
                  </span>
                  <span className="service-timeline-pill">{service.timeline}</span>
                </div>
                <h3>{service.title}</h3>
                <strong>{service.lead}</strong>
                <p>{service.description}</p>
                <ul className="service-deliverables">
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="service-card-footer">
                  <div className="service-price-group">
                    <span className="service-price-label">
                      {service.price === "Custom quote" ? "Pricing" : "Package rate"}
                    </span>
                    <span className="service-price">{service.price}</span>
                  </div>
                  <a
                    className="service-cta-button"
                    href={service.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Go to Contra <Arrow />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="work" id="work" aria-labelledby="work-title">
          <div className="page-shell">
            <header className="section-heading section-heading--work">
              <div>
                <p className="section-label">Selected work</p>
                <h2 id="work-title">Work that speaks for itself.</h2>
              </div>
              <p>
                {projects.length} real-world projects across brand identity, web
                &amp; interactive UI, Rive motion, and content design.
              </p>
            </header>

            <div
              className="filter-tabs filter-tabs--dark work-tabs"
              role="tablist"
              aria-label="Filter selected work by category"
            >
              {workTabs.map((tab) => {
                const isSelected = activeWorkTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`work-tab-${tab.id.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="work-panel"
                    className={`filter-tab${isSelected ? " is-active" : ""}`}
                    onClick={() => setActiveWorkTab(tab.id)}
                  >
                    <span>{tab.label}</span>
                    <span className="filter-tab-count">{tab.count}</span>
                  </button>
                );
              })}
            </div>

            <div
              id="work-panel"
              key={activeWorkTab}
              role="tabpanel"
              aria-labelledby={`work-tab-${activeWorkTab.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              className="project-grid"
            >
              {filteredProjects.map((project, index) => (
                <article
                  className="project-card"
                  key={project.number}
                  style={{ animationDelay: `${Math.min(index, 7) * 40}ms` }}
                  data-scaffold
                >
                  <a
                    className="project-primary-link"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open the ${project.title} case study on Contra`}
                  >
                    <figure className="project-media">
                      <img
                        className="project-media-backdrop"
                        src={project.image}
                        alt=""
                        aria-hidden="true"
                        decoding="async"
                      />
                      <span className="project-badge">{project.filterCategory}</span>
                      <img
                        className="project-media-image"
                        src={project.image}
                        alt={project.alt}
                        width={project.width}
                        height={project.height}
                        decoding="async"
                      />
                      <figcaption>
                        <span>{project.number}</span>
                        <span>
                          Open case study <Arrow />
                        </span>
                      </figcaption>
                    </figure>
                  </a>

                  <div className="project-copy">
                    <div className="project-meta-row">
                      <p>{project.category}</p>
                      <span className="project-number-tag">{project.number}</span>
                    </div>
                    <h3>
                      <a href={project.href} target="_blank" rel="noreferrer">
                        {project.title}
                      </a>
                    </h3>
                    <span className="project-summary">{project.summary}</span>

                    <div className="project-links">
                      <a
                        className="project-link-case"
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Case study <Arrow />
                      </a>
                      {project.liveUrl ? (
                        <a
                          className="project-live-pill"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {project.liveLabel ?? "Live demo"} <Arrow />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}

              {activeWorkTab === "All" ? (
                <article className="project-card project-card--archive" data-scaffold>
                  <a
                    className="project-archive-link"
                    href={contraUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="project-archive-kicker">Full Archive</span>
                    <h3>26+ Projects on Contra</h3>
                    <p>
                      Browse more brand identities, websites, motion work, and
                      client reviews on my Contra profile.
                    </p>
                    <span className="project-archive-cta">
                      View full archive <Arrow />
                    </span>
                  </a>
                </article>
              ) : null}
            </div>

            {activeWorkTab !== "All" && filteredProjects.length % 3 !== 0 ? (
              <div className="archive-link">
                <a href={contraUrl} target="_blank" rel="noreferrer">
                  View the complete portfolio on Contra <Arrow />
                </a>
              </div>
            ) : null}
          </div>
        </section>

        <section className="testimonial-band" aria-label="Client testimonial">
          <div className="page-shell testimonial-inner" data-scaffold>
            <span className="testimonial-mark" aria-hidden="true">“</span>
            <div>
              <p className="testimonial-stars" aria-label="Five out of five stars">
                ★★★★★
              </p>
              <blockquote>{testimonial.quote}</blockquote>
              <p className="testimonial-attribution">
                <strong>{testimonial.author}</strong>
                <span>{testimonial.meta}</span>
              </p>
            </div>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="page-shell contact-inner" data-scaffold>
            <header className="contact-header">
              <p className="section-label">Start a project</p>
              <h2 id="contact-title">Need a brand identity, website, or interactive UI?</h2>
              <p className="contact-lead">
                Book a free intro call to talk through what you’re building, or hire me directly on Contra.
              </p>
              <ul className="contact-assurances" aria-label="What happens next">
                <li>No polished brief required</li>
                <li>Clear scope and pricing upfront</li>
                <li>Direct collaboration throughout</li>
              </ul>
            </header>

            <div className="contact-secondary-row" aria-label="Contact options">
              <a
                className="secondary-button contact-primary-cta"
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
              >
                Book a Call <Arrow />
              </a>
              <a
                className="secondary-button secondary-button--light contact-contra-mobile"
                href={contraUrl}
                target="_blank"
                rel="noreferrer"
              >
                Hire on Contra <Arrow />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner page-shell">
          <a className="brand-lockup" href="#top" aria-label="Back to top">
            <span className="brand-name">Jonathan Swanson</span>
          </a>
          <p>Seattle brand identity design, interactive UI, and marketing websites.</p>
          <div>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>

      <div
        className="floating-contact is-prominent"
        ref={floatingContactRef}
        aria-label="Hire Jonathan Swanson on Contra"
      >
        <ContraHireMeButton />
      </div>
    </>
  );
}
