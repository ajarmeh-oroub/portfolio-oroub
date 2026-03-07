import { useState, useEffect } from "react";
import useMediaQuery from "../customhooks/useMediaQuery";

export default function Header({ dark, toggleTheme, t, isRTL, lang, toggleLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 640px)");

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      const close = () => setMenuOpen(false);
      window.addEventListener("scroll", close, { once: true });
      return () => window.removeEventListener("scroll", close);
    }
  }, [menuOpen]);

  const navLinks = [
    { label: t.nav.home,     href: "#home" },
    { label: t.nav.about,    href: "#about" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.contact,  href: "#contact" },
  ];

  const navBg = scrolled || menuOpen
    ? dark ? "rgba(10,10,18,.96)" : "rgba(255,255,255,.96)"
    : "transparent";

  const arabicFont = "'Cairo', sans-serif";
  const latinFont  = "'DM Sans', sans-serif";

  return (
    <>
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 1.5rem", height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        transition: "background .3s, border-color .3s",
        background: navBg,
        backdropFilter: scrolled || menuOpen ? "blur(18px)" : "none",
        borderBottom: scrolled || menuOpen ? `1px solid ${dark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.06)"}` : "none",
        direction: isRTL ? "rtl" : "ltr",
      }}>
        {/* Logo */}
        <a href="#home" onClick={() => setMenuOpen(false)}
          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.35rem", letterSpacing: "-0.5px", color: dark ? "#fff" : "#0a0a12", textDecoration: "none" }}>
          Oroub<span style={{ color: "#7c5cbf" }}>.</span>
        </a>

        {/* Desktop nav */}
        {!isMobile && (
          <nav style={{ display: "flex", gap: "1.75rem", alignItems: "center" }}>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}
                style={{ fontFamily: isRTL ? arabicFont : latinFont, fontSize: ".92rem", fontWeight: 500, color: dark ? "rgba(255,255,255,.7)" : "#333", textDecoration: "none", letterSpacing: isRTL ? "0" : ".02em", transition: "color .2s" }}
                onMouseEnter={(e) => (e.target.style.color = "#7c5cbf")}
                onMouseLeave={(e) => (e.target.style.color = dark ? "rgba(255,255,255,.7)" : "#333")}
              >{l.label}</a>
            ))}
            <LangBtn lang={lang} toggleLang={toggleLang} dark={dark} label={t.a11y.switchLang} />
            <ThemeBtn dark={dark} toggleTheme={toggleTheme} label={t.a11y.toggleTheme} />
          </nav>
        )}

        {/* Mobile right side */}
        {isMobile && (
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <LangBtn lang={lang} toggleLang={toggleLang} dark={dark} label={t.a11y.switchLang} />
            <ThemeBtn dark={dark} toggleTheme={toggleTheme} label={t.a11y.toggleTheme} />
            <button onClick={() => setMenuOpen((o) => !o)} aria-label={t.a11y.toggleMenu}
              style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", display: "flex", flexDirection: "column", gap: "5px", width: "28px" }}>
              {[0,1,2].map((i) => (
                <span key={i} style={{
                  display: "block", height: "2px", borderRadius: "2px",
                  background: dark ? "rgba(255,255,255,.8)" : "rgba(0,0,0,.7)",
                  transition: "transform .25s, opacity .25s, width .25s",
                  width: menuOpen && i === 1 ? "0" : i === 2 ? "16px" : "24px",
                  transform: menuOpen ? i === 0 ? "translateY(7px) rotate(45deg)" : i === 2 ? "translateY(-7px) rotate(-45deg)" : "none" : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }} />
              ))}
            </button>
          </div>
        )}
      </header>

      {/* Mobile dropdown */}
      {isMobile && (
        <div style={{
          position: "fixed", top: "64px", left: 0, right: 0, zIndex: 99,
          background: dark ? "rgba(10,10,18,.97)" : "rgba(255,255,255,.97)",
          backdropFilter: "blur(18px)",
          borderBottom: `1px solid ${dark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.06)"}`,
          display: "flex", flexDirection: "column",
          padding: menuOpen ? "1rem 1.5rem 1.5rem" : "0 1.5rem",
          maxHeight: menuOpen ? "360px" : "0",
          overflow: "hidden", transition: "max-height .35s ease, padding .35s ease",
          direction: isRTL ? "rtl" : "ltr",
        }}>
          {navLinks.map((l, i) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: isRTL ? arabicFont : latinFont, fontSize: "1.1rem", fontWeight: 500,
                color: dark ? "rgba(255,255,255,.8)" : "#222", textDecoration: "none",
                padding: "14px 0",
                borderBottom: i < navLinks.length - 1 ? `1px solid ${dark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.05)"}` : "none",
              }}
            >{l.label}</a>
          ))}
        </div>
      )}
    </>
  );
}

function ThemeBtn({ dark, toggleTheme, label }) {
  return (
    <button onClick={toggleTheme}
      style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.1rem", padding: "4px 6px", lineHeight: 1 }}
      title={label}>
      {dark ? "☀️" : "🌙"}
    </button>
  );
}

function LangBtn({ lang, toggleLang, dark, label }) {
  return (
    <button onClick={toggleLang}
      style={{
        background: "none", border: `1px solid ${dark ? "rgba(255,255,255,.18)" : "rgba(0,0,0,.15)"}`,
        borderRadius: "6px", cursor: "pointer", padding: "4px 10px",
        fontFamily: lang === "ar" ? "'DM Sans', sans-serif" : "'Cairo', sans-serif",
        fontSize: ".82rem", fontWeight: 600,
        color: dark ? "rgba(255,255,255,.75)" : "#444",
        transition: "border-color .2s, color .2s",
        lineHeight: 1.4,
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#7c5cbf"; e.currentTarget.style.color = "#7c5cbf"; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = dark ? "rgba(255,255,255,.18)" : "rgba(0,0,0,.15)"; e.currentTarget.style.color = dark ? "rgba(255,255,255,.75)" : "#444"; }}
      title={label}>
      {lang === "en" ? "ع" : "EN"}
    </button>
  );
}