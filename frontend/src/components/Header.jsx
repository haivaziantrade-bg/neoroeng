import { useEffect, useState } from "react";
import { Brain, Menu, X } from "lucide-react";
import { SECTIONS } from "@/lib/sections";
import { useLeadForm } from "@/context/LeadFormContext";

const navLinks = SECTIONS.filter((s) =>
  ["problem", "memory", "solution", "process", "audio", "author"].includes(s.id),
);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openForm } = useLeadForm();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`ne-header ${scrolled ? "scrolled" : ""}`}
      data-testid="site-header"
    >
      <div className="ne-header__inner">
        <div
          className="ne-header__logo"
          onClick={() => handleNav("hero")}
          data-testid="header-logo"
        >
          <span className="logo-mark">
            <Brain size={20} />
          </span>
          <span className="logo-text">
            Neuro<span>English</span>
          </span>
        </div>

        <nav className="ne-header__nav" data-testid="header-nav">
          {navLinks.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNav(s.id);
              }}
              data-testid={`nav-link-${s.id}`}
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="ne-header__cta-wrap">
          <button
            className="ne-btn ne-btn--sm"
            onClick={() => openForm("Header — Запиши се")}
            data-testid="header-cta-button"
          >
            Запиши се
          </button>
          <button
            className="ne-header__mobile-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Меню"
            data-testid="mobile-menu-toggle"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="ne-header__mobile-panel" data-testid="mobile-menu-panel">
          {navLinks.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNav(s.id);
              }}
              data-testid={`mobile-nav-link-${s.id}`}
            >
              {s.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
