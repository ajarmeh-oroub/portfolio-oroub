import { useState, useEffect } from "react";
import { theme, fonts } from "./helpers";

export default function Header({ dark, toggleTheme, lang, toggleLang, t, isRTL }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const c = theme(dark);
  const f = fonts(isRTL);
  const nav = t.nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    [nav.home, "#home"],
    [nav.about, "#about"],
    [nav.services, "#services"],
    [nav.projects, "#projects"],
    [nav.contact, "#contact"],
  ];

  const iconBtn = {
    width: "34px",
    height: "34px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: `1px solid ${c.line}`,
    borderRadius: "4px",
    background: "transparent",
    color: c.ink,
    cursor: "pointer",
    fontFamily: f.mono,
    fontSize: ".78rem",
    flexShrink: 0,
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: c.paper,
        borderBottom: `1px solid ${scrolled ? c.line : "transparent"}`,
        transition: "border-color .2s, background .3s",
      }}
    >
      <div
        style={{
          width: "100%",
          padding: "1rem clamp(1.25rem, 5vw, 2.5rem)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          direction: isRTL ? "rtl" : "ltr",
        }}
      >
        <a href="#home" style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700, fontSize: "1.05rem", color: c.ink, textDecoration: "none", letterSpacing: "-.02em" }}>
          OA<span style={{ color: c.stamp }}>.</span>
        </a>

        {/* Desktop nav */}
        <nav style={{ display: "none", gap: "1.75rem", alignItems: "center" }} className="header-nav-desktop">
          {links.map(([label, href]) => (
            <a key={href} href={href} style={{ fontFamily: f.mono, fontSize: ".85rem", color: c.inkSoft, textDecoration: "none" }}>
              {label}
            </a>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
          <button aria-label={t.a11y.switchLang} onClick={toggleLang} style={iconBtn}>
            {lang === "en" ? "ع" : "EN"}
          </button>
          <button aria-label={t.a11y.toggleTheme} onClick={toggleTheme} style={iconBtn}>
            {dark ? "☀" : "☾"}
          </button>
          <button
            aria-label={t.a11y.toggleMenu}
            onClick={() => setOpen((o) => !o)}
            style={{ ...iconBtn, display: "flex" }}
            className="header-menu-btn"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          style={{
            borderTop: `1px solid ${c.line}`,
            padding: "0.5rem clamp(1.25rem, 5vw, 2.5rem) 1rem",
            display: "flex",
            flexDirection: "column",
            direction: isRTL ? "rtl" : "ltr",
          }}
          className="header-nav-mobile"
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              style={{ fontFamily: f.mono, fontSize: ".92rem", color: c.ink, textDecoration: "none", padding: ".6rem 0", borderBottom: `1px solid ${c.line}` }}
            >
              {label}
            </a>
          ))}
        </nav>
      )}

      <style>{`
        @media (min-width: 720px) {
          .header-nav-desktop { display: flex !important; }
          .header-menu-btn { display: none !important; }
          .header-nav-mobile { display: none !important; }
        }
        /* Above this width the side rail provides navigation, so the header
           drops its own nav links rather than showing the same links twice. */
        @media (min-width: 1180px) {
          .header-nav-desktop { display: none !important; }
        }
      `}</style>
    </header>
  );
}
