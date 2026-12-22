import { useEffect, useState } from "react";
import { theme, fonts } from "./helpers";

const SECTIONS = [
  { id: "home", index: "01" },
  { id: "about", index: "02" },
  { id: "services", index: "03" },
  { id: "projects", index: "04" },
  { id: "contact", index: "05" },
];

// A sticky left-margin rail, visible only on wide desktop screens, so the page
// reads as a document with a working margin instead of a narrow column lost
// in empty space. Flips to the right margin in RTL.
export default function SideRail({ dark, t, isRTL }) {
  const c = theme(dark);
  const f = fonts(isRTL);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const labels = {
    home: t.nav.home, about: t.nav.about, services: t.nav.services, projects: t.nav.projects, contact: t.nav.contact,
  };

  return (
    <div
      className="side-rail"
      style={{
        position: "fixed",
        top: 0,
        [isRTL ? "right" : "left"]: 0,
        height: "100vh",
        width: "240px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 clamp(1.5rem, 3vw, 2.5rem)",
        borderInlineEnd: isRTL ? "none" : `1px solid ${c.line}`,
        borderInlineStart: isRTL ? `1px solid ${c.line}` : "none",
        boxSizing: "border-box",
        direction: isRTL ? "rtl" : "ltr",
      }}
    >
      <nav style={{ display: "flex", flexDirection: "column", gap: "1.3rem" }}>
        {SECTIONS.map((s) => {
          const isActive = active === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: ".6rem",
                textDecoration: "none",
                color: isActive ? c.ink : c.inkFaint,
                transition: "color .15s",
              }}
            >
              <span style={{ fontFamily: f.mono, fontSize: ".72rem", color: isActive ? c.stamp : c.inkFaint, width: "1.1rem", flexShrink: 0 }}>
                {s.index}
              </span>
              <span style={{ fontFamily: f.mono, fontSize: ".84rem", fontWeight: isActive ? 600 : 400 }}>
                {labels[s.id]}
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
