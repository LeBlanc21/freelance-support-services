import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, ArrowRight, Menu, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brandName, profile, services } from "@/lib/portfolio";

const nav = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Qualifications", to: "/qualifications" },
  { label: "How We Work", to: "/how-i-work" },
  { label: "FAQ", to: "/faq" },
] as const;
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="site-width header-inner">
          <Link to="/" className="brand" aria-label={`${brandName}, home`}>
            <img className="brand-logo" src="/fss-logo.svg" alt="" />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={pathname === n.to ? "nav-link active" : "nav-link"}
              >
                {n.label}
              </Link>
            ))}
            <Button asChild variant="secondary">
              <Link to="/contact">
                Let’s Talk <ArrowUpRight />
              </Link>
            </Button>
          </nav>
          <Button
            className="mobile-toggle"
            variant="ghost"
            size="icon"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>
                {n.label}
                <ArrowUpRight size={18} />
              </Link>
            ))}
            <Button asChild variant="secondary">
              <Link to="/contact">
                Let’s Talk <ArrowUpRight />
              </Link>
            </Button>
          </nav>
        )}
      </header>
      <main id="main" key={pathname} className="page-enter">
        {children}
      </main>
      <footer className="site-footer">
        <div className="site-width">
          <div className="footer-top">
            <Link to="/" className="footer-brand" aria-label={`${brandName}, home`}>
              <img className="footer-brand-logo" src="/fss-logo.svg" alt="" />
            </Link>
            <p>
              Creative thinking. Dependable support.
              <br />A thoughtful partner for your business.
            </p>
            <Link to="/contact" className="footer-contact">
              Let’s make things happen <ArrowUpRight size={22} />
            </Link>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <nav aria-label="Footer navigation">
              <Link to="/">Home</Link>
              {nav.map((n) => (
                <Link key={n.to} to={n.to}>
                  {n.label}
                </Link>
              ))}
              <Link to="/contact">Contact</Link>
            </nav>
            <div className="legal-links">
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const [visible, setVisible] = useState(true);
  const [element, setElement] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    setVisible(false);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [element]);
  return (
    <div ref={setElement} className={`reveal ${visible ? "visible" : ""} ${className}`}>
      {children}
    </div>
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
    </div>
  );
}
export function PageIntro({ label, title, text }: { label: string; title: string; text: string }) {
  return (
    <section className="page-intro site-width">
      <Eyebrow>{label}</Eyebrow>
      <h1>{title}</h1>
      <p>{text}</p>
    </section>
  );
}
export function ContactBand() {
  return (
    <section className="contact-band">
      <div className="site-width contact-band-inner">
        <div>
          <Eyebrow>GOOD WORK STARTS WITH A CONVERSATION</Eyebrow>
          <h2>
            What can we create <em>together?</em>
          </h2>
        </div>
        <Button asChild variant="warm" size="lg">
          <Link to="/contact">
            Let’s Talk About Your Project <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function ServiceCards({ featured = false }: { featured?: boolean }) {
  return (
    <div className="service-grid">
      {(featured ? services.slice(0, 3) : services).map((s, index) => (
        <Reveal key={s.title}>
          <article className="service-card">
            <div className="service-card-top">
              <s.icon size={27} strokeWidth={1.4} />
              <span>0{index + 1}</span>
            </div>
            <span className="service-category">{s.category}</span>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            {!featured && (
              <ul>
                {s.tasks.map((t) => (
                  <li key={t}>
                    <Check size={14} />
                    {t}
                  </li>
                ))}
              </ul>
            )}
            <Link to="/contact" className="service-link">
              {featured ? "Explore this service" : "Discuss your project"}
              <ArrowUpRight size={19} />
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
export function PortraitPlaceholder() {
  return (
    <div
      className="portrait-placeholder"
      role="img"
      aria-label="Freelance Support Services brand mark"
    >
      <img src="/fss-logo.svg" alt="" />
    </div>
  );
}
export function TextLink({
  children,
  to = "/services",
}: {
  children: ReactNode;
  to?: "/services" | "/about" | "/qualifications" | "/how-i-work" | "/contact";
}) {
  return (
    <Link to={to} className="text-link">
      {children}
      <ArrowRight size={18} />
    </Link>
  );
}
