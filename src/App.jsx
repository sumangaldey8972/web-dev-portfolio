import { useId, useState } from "react";
import { ArrowRight, ArrowUpRight, Browser, ChatsCircle, CheckCircle, Code, Gauge, Lightning, LinkedinLogo, List, Monitor, PaperPlaneTilt, RocketLaunch, ShoppingCart, Stack, Target, X } from "@phosphor-icons/react";

const services = [
  { icon: Monitor, title: "Business Websites", copy: "Professional, conversion-focused websites that make your business look established." },
  { icon: ShoppingCart, title: "E-commerce Stores", copy: "Smooth online shops that make products easy to discover, buy and manage." },
  { icon: Code, title: "Custom Web Apps", copy: "Purpose-built web applications shaped around your workflow and goals." },
  { icon: Stack, title: "Landing Pages", copy: "Focused campaign pages designed to turn the right visitors into enquiries." },
  { icon: Browser, title: "Website Redesign", copy: "A clearer, faster and more premium experience for an existing website." },
  { icon: Gauge, title: "Performance & SEO", copy: "Speed, technical foundations and on-page structure that help you get found." },
];

const projects = [
  {
    number: "01",
    title: "Route Tech GPS",
    type: "Fleet & VLTD compliance platform",
    image: "/assets/project-routetech.png",
    url: "https://routetechgps.com/",
    copy: "A conversion-focused web platform for a government-approved AIS-140 VLTD and GPS tracking provider across 38 districts—built with doorstep fitting booking, RTO compliance flows, and live tracking previews.",
  },
  {
    number: "02",
    title: "Imperial Satyendra",
    type: "Luxury hospitality & wedding venue",
    image: "/assets/project-imperialsatyendra.png",
    url: "https://www.imperialsatyendra.com/",
    copy: "An editorial hospitality website for a luxury hotel, dining and wedding destination in Patna—structured around immersive storytelling, interactive gallery views, room showcases, and stay, dining and celebration enquiries.",
  },
  {
    number: "03",
    title: "GiftNowMart",
    type: "Digital e-commerce marketplace",
    image: "/assets/project-giftnowmart.png",
    url: "https://giftnowmart.com/",
    copy: "An instant digital gift card store covering 500+ US brands—designed for fast discovery, fiat and crypto checkout flows, interactive gift card personalization, and high-trust conversion.",
  },
  {
    number: "04",
    title: "The Cartel AI",
    type: "Web3 media & ad platform",
    image: "/assets/project-thecartel.png",
    url: "https://www.thecartel.ai/",
    copy: "A Web3 crypto advertising network and market intelligence hub featuring a live breaking-news feed, publisher and advertiser journeys, and multi-channel campaign positioning.",
  },
];

const process = [
  { title: "Discover", copy: "We clarify your goals, audience, content and the outcome the website needs to create." },
  { title: "Plan", copy: "We shape the sitemap, page flow, visual direction, timeline and practical build scope." },
  { title: "Build", copy: "The design becomes a fast, responsive experience with regular progress updates." },
  { title: "Launch", copy: "After testing and refinement, your website goes live with a clean handover." },
];

const packages = [
  { title: "Business Website", copy: "A polished, high-performing site for a growing service business.", tag: "Best for credibility" },
  { title: "E-commerce Store", copy: "A complete online store designed to showcase and sell your products.", tag: "Best for selling" },
  { title: "Custom Web App", copy: "A tailored web application for a more specialised workflow or idea.", tag: "Built around you" },
];

function Logo() {
  const id = useId();
  const outerId = `${id}-outer`;
  const sweepId = `${id}-sweep`;
  const navyId = `${id}-navy`;
  const clipId = `${id}-clip`;

  return (
    <a className="logo" href="#top" aria-label="Cyrus Web Services home">
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id={outerId} x1="14" y1="8" x2="48" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#19A8FF" />
              <stop offset="55%" stopColor="#0867F2" />
              <stop offset="100%" stopColor="#1598FF" />
            </linearGradient>
            <linearGradient id={sweepId} x1="48" y1="10" x2="12" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22B2FF" />
              <stop offset="60%" stopColor="#0867F2" />
              <stop offset="100%" stopColor="#054ED1" />
            </linearGradient>
            <linearGradient id={navyId} x1="22" y1="42" x2="54" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#07143B" />
              <stop offset="100%" stopColor="#0B2D82" />
            </linearGradient>
            <clipPath id={clipId}>
              <path d="M53.2 17.4 A24.5 24.5 0 1 0 53.2 46.6 L43.4 39.2 A12.2 12.2 0 1 1 43.4 24.8 Z" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clipId})`}>
            <rect x="4" y="4" width="56" height="56" fill={`url(#${outerId})`} />
            <path d="M55 15 C42 5, 16 10, 11 32 C7 49, 20 58, 33 58 C18 53, 14 39, 18 26 C22 14, 38 11, 55 21 Z" fill={`url(#${sweepId})`} />
            <path d="M21 44 C26 53, 41 53, 55 44 L45 36 C37 42, 27 42, 21 34 Z" fill={`url(#${navyId})`} />
            <path d="M11 36 C12 52, 28 60, 48 52 C51 50, 54 48, 55 45 C42 53, 25 53, 17 41 Z" fill={`url(#${outerId})`} opacity="0.92" />
          </g>
        </svg>
      </span>
      <span>
        <strong>Cyrus Web Services</strong>
        <small>cyruswebservices.com</small>
      </span>
    </a>
  );
}

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const closeMenu = () => setMenuOpen(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      service: String(formData.get("service") || "").trim(),
      details: String(formData.get("details") || "").trim(),
    };

    setSending(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Unable to send your message right now.");
      }
      form.reset();
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to send your message right now.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <div className="container nav-wrap">
          <Logo />
          <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
            <a href="#work" onClick={closeMenu}>Work</a><a href="#services" onClick={closeMenu}>Services</a><a href="#process" onClick={closeMenu}>Process</a><a href="#packages" onClick={closeMenu}>Packages</a><a href="#about" onClick={closeMenu}>About</a><a className="button button-small" href="#contact" onClick={closeMenu}>Start a project</a>
          </nav>
          <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <X size={24} /> : <List size={26} />}</button>
        </div>
      </header>

      <main>
        <section className="hero section-glow">
          <div className="container hero-grid">
            <div className="hero-copy"><div className="eyebrow"><span /> Web development &amp; consultancy</div><h1>Digital experiences built for real <em>business growth</em></h1><p className="lead">Custom websites, online stores and web applications that help businesses stand out, reach the right audience and turn attention into action.</p><div className="hero-actions"><a className="button" href="#contact">Start a project <ArrowRight size={18} weight="bold" /></a><a className="button button-outline" href="#work">View our work</a></div></div>
            <div className="hero-visual" aria-label="Responsive e-commerce website shown across laptop, tablet and mobile"><div className="hero-halo" /><img src="/assets/hero-devices.png" alt="Responsive outdoor e-commerce website displayed on multiple devices" /></div>
          </div>
          <div className="container value-strip" aria-label="Key benefits"><div><Lightning size={25} weight="duotone" /><span>Business-focused solutions</span></div><div><Stack size={25} weight="duotone" /><span>Clean, high-performing builds</span></div><div><Target size={25} weight="duotone" /><span>A clear, dependable process</span></div></div>
        </section>

        <section className="section services" id="services">
          <div className="container">
            <div className="section-intro split-intro"><div><div className="kicker">Services</div><h2>End-to-end web development for growing businesses</h2></div><p>From new builds to thoughtful improvements, we create digital solutions that look great, work smoothly and support practical business goals.</p></div>
            <div className="service-stage"><div className="stage-head"><span><Monitor size={25} /></span><div><strong>Build</strong><small>Create the right digital foundation.</small></div></div><div className="stage-head"><span><ShoppingCart size={25} /></span><div><strong>Grow</strong><small>Turn your website into a business tool.</small></div></div><div className="stage-head"><span><RocketLaunch size={25} /></span><div><strong>Optimise</strong><small>Improve speed, visibility and results.</small></div></div></div>
            <div className="service-grid">{services.map(({ icon: Icon, title, copy }) => <article className="service-item" key={title}><span className="icon-box"><Icon size={26} weight="duotone" /></span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
            <div className="capability-band"><h3>The right type of website for your business</h3><div className="capability-list">{["Business websites", "E-commerce stores", "Custom web apps", "Landing pages"].map((item) => <span key={item}><CheckCircle size={20} weight="fill" />{item}</span>)}</div></div>
          </div>
        </section>

        <section className="section projects" id="work">
          <div className="container">
            <div className="section-intro section-heading-row"><div><div className="kicker">Selected work</div><h2>Projects built to feel clear, useful and memorable</h2></div><p>Live websites and digital platforms shipped across fleet tech, hospitality, e-commerce and Web3—each built around a specific business goal.</p></div>
            <div className="project-list">{projects.map((project, index) => <article className={index % 2 ? "project-row reverse" : "project-row"} key={project.title}><div className="project-image"><img src={project.image} alt={`${project.title} website presented on a laptop`} /></div><div className="project-copy"><span>{project.number} / {project.type}</span><h3>{project.title}</h3><p>{project.copy}</p><div className="project-links"><a href={project.url} target="_blank" rel="noopener noreferrer">Visit live site <ArrowUpRight size={18} weight="bold" /></a><a className="project-link-secondary" href="#contact">Build something similar <ArrowRight size={17} weight="bold" /></a></div></div></article>)}</div>
          </div>
        </section>

        <section className="section process" id="process"><div className="container"><div className="section-intro process-intro"><div><div className="kicker">The process</div><h2>A clear path from idea to launch</h2></div><p>Simple communication, practical decisions and no mystery about what happens next.</p></div><div className="process-grid">{process.map((step, index) => <article key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.copy}</p></article>)}</div></div></section>

        <section className="section about" id="about"><div className="container about-grid"><div><div className="kicker">Why work with us</div><h2>A focused, consultative approach to web development</h2></div><div className="about-points"><article><Target size={28} weight="duotone" /><div><h3>Business-minded</h3><p>Every design and technical choice supports a clear business goal.</p></div></article><article><ChatsCircle size={28} weight="duotone" /><div><h3>Direct &amp; responsive</h3><p>You work directly with the specialists planning and building your website.</p></div></article><article><Stack size={28} weight="duotone" /><div><h3>Practical &amp; long-term</h3><p>Clean, maintainable work that is easy to manage and ready to grow.</p></div></article></div></div></section>

        <section className="section packages" id="packages"><div className="container"><div className="section-intro package-intro"><div><div className="kicker">Packages</div><h2>Simple starting points, tailored to your goals</h2></div><p>Every project is scoped around what your business actually needs. These packages make the first conversation easier.</p></div><div className="package-grid">{packages.map((item) => <article key={item.title}><span>{item.tag}</span><h3>{item.title}</h3><p>{item.copy}</p><a href="#contact">Get a tailored quote <ArrowRight size={18} weight="bold" /></a></article>)}</div></div></section>

        <section className="contact" id="contact"><div className="container contact-grid"><div className="contact-copy"><div className="kicker light">Start your project</div><h2>Let’s build your next website</h2><p>Tell us what you are working on. We’ll help you turn the idea into a clear, high-quality web experience.</p><div className="contact-note"><CheckCircle size={20} weight="fill" /> Clear scope, honest guidance and a practical next step.</div></div><form className="contact-form" onSubmit={handleSubmit}>{sent ? <div className="success-state" role="status"><CheckCircle size={46} weight="duotone" /><h3>Project brief received</h3><p>Thanks—your enquiry has been sent to the Cyrus Web Services team. We’ll get back to you shortly.</p><button type="button" onClick={() => setSent(false)}>Send another</button></div> : <><div className="form-row"><label>Name<input required name="name" autoComplete="name" placeholder="Your name" /></label><label>Email<input required type="email" name="email" autoComplete="email" placeholder="you@company.com" /></label></div><label>What do you need?<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Business website</option><option>E-commerce store</option><option>Custom web app</option><option>Website redesign</option><option>Performance & SEO</option></select></label><label>Project details<textarea required name="details" rows="4" placeholder="Tell us about your business, goals and timeline" /></label>{error ? <p className="form-error" role="alert">{error}</p> : null}<button className="button button-light" type="submit" disabled={sending}>{sending ? "Sending brief..." : <>Send project brief <PaperPlaneTilt size={19} weight="bold" /></>}</button></>}</form></div></section>
      </main>

      <footer><div className="container footer-wrap"><Logo /><p>Premium websites and web solutions for growing businesses · cyruswebservices.com</p><div className="footer-actions"><a className="footer-social" href="https://www.linkedin.com/in/sumangaldey0901/" target="_blank" rel="noopener noreferrer"><LinkedinLogo size={18} weight="fill" /> LinkedIn</a><a href="#top">Back to top <ArrowUpRight size={17} /></a></div></div></footer>
    </div>
  );
}
