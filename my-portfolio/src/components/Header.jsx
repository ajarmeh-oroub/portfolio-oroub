import { useState, useEffect } from "react";
import useMediaQuery from "../customhooks/useMediaQuery";

export default function Header({ dark, toggleTheme }) {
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

  const links = ["Home", "About", "Services", "Projects", "Contact"];

  const navBg =
    scrolled || menuOpen
      ? dark
        ? "rgba(10,10,18,.96)"
        : "rgba(255,255,255,.96)"
      : "transparent";

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "0 1.5rem",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "background .3s, border-color .3s",
          background: navBg,
          backdropFilter: scrolled || menuOpen ? "blur(18px)" : "none",
          borderBottom:
            scrolled || menuOpen
              ? `1px solid ${dark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.06)"}`
              : "none",
        }}
      >
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: "1.35rem",
            letterSpacing: "-0.5px",
            color: dark ? "#fff" : "#0a0a12",
            textDecoration: "none",
          }}
        >
          Oroub<span style={{ color: "#7c5cbf" }}>.</span>
        </a>

        {!isMobile && (
          <nav style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: ".92rem",
                  fontWeight: 500,
                  color: dark ? "rgba(255,255,255,.7)" : "#333",
                  textDecoration: "none",
                  letterSpacing: ".02em",
                  transition: "color .2s",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#7c5cbf")}
                onMouseLeave={(e) =>
                  (e.target.style.color = dark
                    ? "rgba(255,255,255,.7)"
                    : "#333")
                }
              >
                {l}
              </a>
            ))}
            <ThemeBtn dark={dark} toggleTheme={toggleTheme} />
          </nav>
        )}

        {isMobile && (
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <ThemeBtn dark={dark} toggleTheme={toggleTheme} />
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "4px",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                width: "28px",
              }}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    height: "2px",
                    borderRadius: "2px",
                    background: dark
                      ? "rgba(255,255,255,.8)"
                      : "rgba(0,0,0,.7)",
                    transition: "transform .25s, opacity .25s, width .25s",
                    width:
                      menuOpen && i === 1 ? "0" : i === 2 ? "16px" : "24px",
                    transform: menuOpen
                      ? i === 0
                        ? "translateY(7px) rotate(45deg)"
                        : i === 2
                        ? "translateY(-7px) rotate(-45deg)"
                        : "none"
                      : "none",
                    opacity: menuOpen && i === 1 ? 0 : 1,
                  }}
                />
              ))}
            </button>
          </div>
        )}
      </header>

      {isMobile && (
        <div
          style={{
            position: "fixed",
            top: "64px",
            left: 0,
            right: 0,
            zIndex: 99,
            background: dark
              ? "rgba(10,10,18,.97)"
              : "rgba(255,255,255,.97)",
            backdropFilter: "blur(18px)",
            borderBottom: `1px solid ${
              dark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.06)"
            }`,
            display: "flex",
            flexDirection: "column",
            padding: menuOpen ? "1rem 1.5rem 1.5rem" : "0 1.5rem",
            maxHeight: menuOpen ? "320px" : "0",
            overflow: "hidden",
            transition: "max-height .35s ease, padding .35s ease",
          }}
        >
          {links.map((l, i) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "1.1rem",
                fontWeight: 500,
                color: dark ? "rgba(255,255,255,.8)" : "#222",
                textDecoration: "none",
                padding: "14px 0",
                borderBottom:
                  i < links.length - 1
                    ? `1px solid ${
                        dark
                          ? "rgba(255,255,255,.06)"
                          : "rgba(0,0,0,.05)"
                      }`
                    : "none",
              }}
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

function ThemeBtn({ dark, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: "1.1rem",
        padding: "4px 6px",
        lineHeight: 1,
      }}
      title="Toggle theme"
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}