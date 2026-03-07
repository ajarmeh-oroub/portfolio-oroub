import { Section, SectionHeader, Label, sectionTitle } from "./helpers";

export default function AboutMe({ dark }) {
  const stats = [
    { num: "2+", label: "Years Experience" },
    { num: "10+", label: "Projects Shipped" },
    { num: "4", label: "Core Frameworks" },
    { num: "100%", label: "Client Focus" },
  ];

  const skills = [
    { cat: "Frontend", items: ["React.js", "Angular", "Vue 2 & 3", "JavaScript (ES6+)", "HTML5 / CSS3"] },
    { cat: "Backend", items: ["Laravel (PHP)", "ASP.NET Core (C#)", "REST APIs", "Auth & Security"] },
    { cat: "Database", items: ["MySQL", "SQL Server", "phpMyAdmin", "Schema Design"] },
    { cat: "Tools", items: ["Git & GitHub", "Third-party APIs", "CRM Integrations", "Payment Gateways"] },
  ];

  return (
    <Section id="about">
      <SectionHeader label="About Me" dark={dark}>
        The developer behind
        <br />
        <span style={{ color: "#7c5cbf" }}>the code</span>
      </SectionHeader>

      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "clamp(.95rem, 2vw, 1.1rem)",
          color: dark ? "rgba(255,255,255,.65)" : "#444",
          lineHeight: 1.8,
          maxWidth: "620px",
          marginBottom: "clamp(2rem, 5vw, 3.5rem)",
        }}
      >
        I'm a full-stack developer with 2 years of professional experience
        building web applications end-to-end. I care deeply about writing clean,
        maintainable code and delivering products that actually work — on time,
        every time. As a new freelancer, I bring the energy and ownership of
        someone who{" "}
        <strong style={{ color: dark ? "#f8f8ff" : "#0a0a12" }}>
          treats every project like it's my own startup.
        </strong>
      </p>

      {/* Stats — 2 cols on mobile, 4 on desktop */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "1px",
          background: dark ? "rgba(255,255,255,.07)" : "#dddae8",
          borderRadius: "16px",
          overflow: "hidden",
          border: `1px solid ${dark ? "rgba(255,255,255,.07)" : "#dddae8"}`,
          marginBottom: "clamp(2rem, 5vw, 3.5rem)",
        }}
      >
        <style>{`@media(min-width:600px){.stats-inner{grid-template-columns:repeat(4,1fr)!important}}`}</style>
        {stats.map((s) => (
          <div
            key={s.label}
            style={{
              background: dark ? "rgba(12,12,22,.95)" : "rgba(255,255,255,.9)",
              padding: "clamp(1.25rem, 3vw, 2rem) 1rem",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.7rem, 4vw, 2.2rem)",
                fontWeight: 700,
                color: "#7c5cbf",
                lineHeight: 1,
                marginBottom: "6px",
              }}
            >
              {s.num}
            </div>
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: ".75rem",
                color: dark ? "rgba(255,255,255,.4)" : "#666",
                textTransform: "uppercase",
                letterSpacing: ".1em",
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Skills grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "1rem",
        }}
      >
        {skills.map((sk) => (
          <div
            key={sk.cat}
            style={{
              padding: "1.25rem 1.25rem 1rem",
              borderRadius: "14px",
              border: `1px solid ${dark ? "rgba(255,255,255,.07)" : "#e2e0ec"}`,
              background: dark ? "rgba(255,255,255,.025)" : "rgba(255,255,255,.75)",
            }}
          >
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: ".7rem",
                color: "#9d7fe3",
                textTransform: "uppercase",
                letterSpacing: ".14em",
                marginBottom: ".9rem",
                fontWeight: 500,
              }}
            >
              {sk.cat}
            </div>
            {sk.items.map((it, i) => (
              <div
                key={it}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: ".9rem",
                  color: dark ? "rgba(255,255,255,.72)" : "#333",
                  padding: "6px 0",
                  borderBottom: i < sk.items.length - 1
                    ? `1px solid ${dark ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.05)"}`
                    : "none",
                }}
              >
                {it}
              </div>
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}