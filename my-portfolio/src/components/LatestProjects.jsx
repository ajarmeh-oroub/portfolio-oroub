import { useState } from "react";
import { Section, SectionHeader, navBtn } from "./helpers";
import useMediaQuery from "../customhooks/useMediaQuery";

export default function LatestProjects({ dark }) {
  const [active, setActive] = useState(null);
  const [slide, setSlide] = useState(0);
  const isMobile = useMediaQuery("(max-width: 640px)");

  const projects = [
    {
      id: 1,
      title: "Afyiah24",
      subtitle: "Online Pharmacy Marketplace",
      desc: "Multi-role e-commerce platform for pharmacies with product management, order handling, and location-based recommendations. Supports user, pharmacy, and admin roles.",
      tech: ["React.js", "Laravel", "MySQL", "REST API"],
      images: Array.from({ length: 42 }, (_, i) => `/images/afiyah-${i + 1}.png`),
    },
    {
      id: 2,
      title: "Steam.Kiddy",
      subtitle: "Educational Platform for Kids",
      desc: "STEAM methodology learning platform (Science, Technology, Engineering, Art, Math) designed for young learners with interactive content.",
      tech: ["HTML", "CSS", "JavaScript", "JSON"],
      images: Array.from({ length: 15 }, (_, i) => `/images/steam.kiddy-${i + 1}.png`),
    },
    {
      id: 3,
      title: "High View",
      subtitle: "Adventure Gear E-Commerce",
      desc: "Dynamic e-commerce site for adventure gear with product listings, user interactions, cart system, and responsive design throughout.",
      tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      images: Array.from({ length: 11 }, (_, i) => `/images/high-view-${i + 1}.png`),
    },
    {
      id: 4,
      title: "Next Page",
      subtitle: "Modern Blog Platform",
      desc: "Clean blog platform where users can read, write, share, and engage with content. Designed for minimal friction and great reading experience.",
      tech: ["React", "Laravel", "MySQL"],
      images: Array.from({ length: 12 }, (_, i) => `/images/nextpage-${i + 1}.png`),
    },
  ];

  const openModal = (p) => { setActive(p); setSlide(0); };
  const closeModal = () => setActive(null);

  return (
    <Section id="projects">
      <SectionHeader label="Portfolio" dark={dark}>
        Recent work
        <br />
        <span style={{ color: "#7c5cbf" }}>I'm proud of</span>
      </SectionHeader>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 440px), 1fr))",
          gap: "1.25rem",
        }}
      >
        {projects.map((p) => (
          <div
            key={p.id}
            style={{
              borderRadius: "18px",
              overflow: "hidden",
              border: `1px solid ${dark ? "rgba(255,255,255,.07)" : "#e2e0ec"}`,
              background: dark ? "rgba(255,255,255,.025)" : "rgba(255,255,255,.85)",
              transition: "transform .2s, box-shadow .2s",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
            }}
            onClick={() => openModal(p)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = dark
                ? "0 20px 50px rgba(0,0,0,.5)"
                : "0 20px 50px rgba(0,0,0,.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {/* Thumbnail */}
            <div style={{ height: "200px", overflow: "hidden", background: dark ? "#1a1a2e" : "#f0f0f5", position: "relative", flexShrink: 0 }}>
              <img
                src={p.images[0]}
                alt={p.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,.45) 0%, transparent 55%)" }} />
            </div>

            {/* Body */}
            <div style={{ padding: "1.4rem", display: "flex", flexDirection: "column", flex: 1 }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: ".68rem", color: "#9d7fe3", textTransform: "uppercase", letterSpacing: ".12em", marginBottom: ".4rem" }}>
                {p.subtitle}
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", fontWeight: 700, color: dark ? "#f8f8ff" : "#0a0a12", marginBottom: ".6rem", lineHeight: 1.2 }}>
                {p.title}
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: ".88rem", color: dark ? "rgba(255,255,255,.52)" : "#444", lineHeight: 1.65, marginBottom: "1rem", flex: 1 }}>
                {p.desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "1rem" }}>
                {p.tech.map((t) => (
                  <span key={t} style={{ fontFamily: "'DM Mono', monospace", fontSize: ".68rem", padding: "3px 10px", borderRadius: "5px", background: "rgba(124,92,191,.1)", color: "#9d7fe3" }}>
                    {t}
                  </span>
                ))}
              </div>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: ".86rem", fontWeight: 600, color: "#7c5cbf" }}>
                View Screenshots →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {active && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,.85)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", backdropFilter: "blur(6px)" }}
          onClick={closeModal}
        >
          <div
            style={{ background: dark ? "#13131f" : "#fff", borderRadius: "20px", maxWidth: "780px", width: "100%", maxHeight: "90vh", overflow: "auto", padding: isMobile ? "1.25rem" : "2rem" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
              <div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: ".68rem", color: "#9d7fe3", letterSpacing: ".12em", textTransform: "uppercase", marginBottom: ".3rem" }}>{active.subtitle}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: isMobile ? "1.25rem" : "1.55rem", color: dark ? "#f8f8ff" : "#0a0a12", margin: 0 }}>{active.title}</h3>
              </div>
              <button onClick={closeModal} style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer", color: dark ? "rgba(255,255,255,.5)" : "#555", lineHeight: 1, flexShrink: 0, marginLeft: "1rem", padding: 0 }}>✕</button>
            </div>

            {/* Carousel */}
            <div style={{ position: "relative", marginBottom: "1rem", borderRadius: "12px", overflow: "hidden", background: dark ? "#0a0a14" : "#f0f0f5", height: isMobile ? "210px" : "370px" }}>
              <img src={active.images[slide]} alt={`slide ${slide + 1}`} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              <button onClick={(e) => { e.stopPropagation(); setSlide((s) => (s - 1 + active.images.length) % active.images.length); }} style={navBtn("left")}>‹</button>
              <button onClick={(e) => { e.stopPropagation(); setSlide((s) => (s + 1) % active.images.length); }} style={navBtn("right")}>›</button>
              <div style={{ position: "absolute", bottom: 10, right: 12, fontFamily: "'DM Mono', monospace", fontSize: ".7rem", color: "rgba(255,255,255,.8)", background: "rgba(0,0,0,.5)", padding: "3px 9px", borderRadius: "20px" }}>
                {slide + 1} / {active.images.length}
              </div>
            </div>

            {/* Dots */}
            <div style={{ display: "flex", gap: "5px", justifyContent: "center", marginBottom: "1.25rem", flexWrap: "wrap" }}>
              {active.images.slice(0, 12).map((_, i) => (
                <button key={i} onClick={(e) => { e.stopPropagation(); setSlide(i); }} style={{ width: i === slide ? 20 : 7, height: 7, borderRadius: 4, border: "none", cursor: "pointer", transition: "width .2s", background: i === slide ? "#7c5cbf" : (dark ? "rgba(255,255,255,.2)" : "rgba(0,0,0,.14)"), padding: 0, flexShrink: 0 }} />
              ))}
            </div>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {active.tech.map((t) => (
                <span key={t} style={{ fontFamily: "'DM Mono', monospace", fontSize: ".72rem", padding: "4px 12px", borderRadius: "6px", background: "rgba(124,92,191,.1)", color: "#9d7fe3" }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}