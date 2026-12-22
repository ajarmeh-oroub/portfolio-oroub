import { useState } from "react";
import { Section, Entry, Tag, LAYOUT, theme, fonts, navBtn } from "./helpers";
import useMediaQuery from "../customhooks/useMediaQuery";

export default function LatestProjects({ dark, t, isRTL }) {
  const [active, setActive] = useState(null);
  const [slide, setSlide] = useState(0);
  const isMobile = useMediaQuery("(max-width: 640px)");
  const p = t.projects;
  const c = theme(dark);
  const f = fonts(isRTL);

  const openModal = (proj) => {
    if (!proj.images && !proj.evidence) return;
    setActive(proj);
    setSlide(0);
  };
  const closeModal = () => setActive(null);

  return (
    <Section id="projects" maxWidth={LAYOUT.wideMaxWidth}>
      <Entry index="04" label={p.label} dark={dark} isRTL={isRTL}>
        {p.title1} {p.title2}
      </Entry>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "1.5rem" }}>
        {p.items.map((proj) => (
          <div
            key={proj.id}
            onClick={() => openModal(proj)}
            style={{
              border: `1px solid ${c.line}`,
              overflow: "hidden",
              cursor: proj.images || proj.evidence ? "pointer" : "default",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Media slot: screenshot thumbnail OR an inline evidence ledger — both
                fixed to the same aspect ratio so every card in the grid lines up. */}
            {proj.images ? (
              <div style={{ width: "100%", aspectRatio: "16 / 10", flexShrink: 0, background: c.paperRaised }}>
                <img src={proj.images[0]} alt={`${proj.title} ${t.a11y.projectAlt}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
            ) : proj.evidence ? (
              <div style={{ width: "100%", aspectRatio: "16 / 10", flexShrink: 0, background: c.paperRaised, padding: "1.1rem 1.2rem", borderBottom: `1px solid ${c.line}`, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                {proj.evidence.map((row) => (
                  <div key={row.k} style={{ display: "flex", justifyContent: "space-between", gap: ".75rem", padding: ".35rem 0" }}>
                    <span style={{ fontFamily: f.mono, fontSize: ".74rem", color: c.inkSoft }}>{row.k}</span>
                    <span style={{ fontFamily: f.mono, fontSize: ".84rem", fontWeight: 600, color: c.stamp }}>{row.v}</span>
                  </div>
                ))}
              </div>
            ) : null}

            <div style={{ padding: "1.25rem 1.4rem", display: "flex", flexDirection: "column", flex: 1 }}>
              <div style={{ fontFamily: f.mono, fontSize: ".7rem", color: c.stamp, marginBottom: ".3rem" }}>{proj.subtitle}</div>
              <h3 style={{ fontFamily: f.display, fontSize: "1.1rem", fontWeight: 700, color: c.ink, marginBottom: ".5rem" }}>{proj.title}</h3>
              <p style={{ fontFamily: f.body, fontSize: ".9rem", color: c.inkSoft, lineHeight: isRTL ? 1.95 : 1.65, marginBottom: ".9rem", flex: 1, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{proj.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: proj.images || proj.evidence ? ".9rem" : 0 }}>
                {proj.tech.map((tag) => (
                  <Tag key={tag} dark={dark} isRTL={isRTL}>{tag}</Tag>
                ))}
              </div>
              {(proj.images || proj.evidence) && (
                <span style={{ fontFamily: f.mono, fontSize: ".8rem", fontWeight: 600, color: c.ink }}>{proj.ctaLabel || p.viewScreenshots}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {active && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,.72)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }} onClick={closeModal}>
          <div style={{ background: c.paper, border: `1px solid ${c.line}`, borderRadius: "6px", maxWidth: "740px", width: "100%", maxHeight: "90vh", overflow: "auto", padding: isMobile ? "1.25rem" : "2rem", direction: isRTL ? "rtl" : "ltr" }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
              <div>
                <div style={{ fontFamily: f.mono, fontSize: ".7rem", color: c.stamp, marginBottom: ".3rem" }}>{active.subtitle}</div>
                <h3 style={{ fontFamily: f.display, fontWeight: 700, fontSize: isMobile ? "1.2rem" : "1.5rem", color: c.ink, margin: 0 }}>{active.title}</h3>
              </div>
              <button onClick={closeModal} aria-label={t.a11y.closeModal} style={{ background: "none", border: "none", fontSize: "1.4rem", cursor: "pointer", color: c.inkSoft, lineHeight: 1, flexShrink: 0, marginInlineStart: "1rem", padding: 0 }}>✕</button>
            </div>

            {active.images && (
              <>
                <div style={{ position: "relative", marginBottom: "1rem", borderRadius: "4px", overflow: "hidden", background: c.paperRaised, height: isMobile ? "210px" : "370px" }}>
                  <img src={active.images[slide]} alt={`${t.a11y.slideAlt} ${slide + 1}`} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  <button onClick={(e) => { e.stopPropagation(); setSlide((s) => (s - 1 + active.images.length) % active.images.length); }} style={navBtn(isRTL ? "right" : "left", c)}>‹</button>
                  <button onClick={(e) => { e.stopPropagation(); setSlide((s) => (s + 1) % active.images.length); }} style={navBtn(isRTL ? "left" : "right", c)}>›</button>
                  <div style={{ position: "absolute", bottom: 10, insetInlineEnd: 12, fontFamily: f.mono, fontSize: ".7rem", color: "#fff", background: "rgba(0,0,0,.55)", padding: "3px 9px", borderRadius: "3px" }}>{slide + 1} / {active.images.length}</div>
                </div>
                <div style={{ display: "flex", gap: "5px", justifyContent: "center", marginBottom: "1.25rem", flexWrap: "wrap" }}>
                  {active.images.slice(0, 12).map((_, i) => (
                    <button key={i} onClick={(e) => { e.stopPropagation(); setSlide(i); }} style={{ width: i === slide ? 18 : 7, height: 7, borderRadius: 3, border: "none", cursor: "pointer", background: i === slide ? c.stamp : c.line, padding: 0, flexShrink: 0 }} />
                  ))}
                </div>
              </>
            )}

            {active.evidence && (
              <div style={{ marginBottom: "1.25rem" }}>
                {active.evidence.map((row) => (
                  <div key={row.k} style={{ display: "flex", justifyContent: "space-between", padding: ".5rem 0", borderBottom: `1px solid ${c.line}` }}>
                    <span style={{ fontFamily: f.body, fontSize: ".9rem", color: c.inkSoft }}>{row.k}</span>
                    <span style={{ fontFamily: f.mono, fontSize: ".9rem", fontWeight: 600, color: c.stamp }}>{row.v}</span>
                  </div>
                ))}
              </div>
            )}

            {active.note && (
              <p style={{ fontFamily: f.body, fontSize: ".92rem", color: c.inkSoft, lineHeight: isRTL ? 1.95 : 1.7, marginBottom: "1.25rem" }}>{active.note}</p>
            )}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {active.tech.map((tag) => (
                <Tag key={tag} dark={dark} isRTL={isRTL}>{tag}</Tag>
              ))}
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
