import { Section, SectionHeader } from "./helpers";

export default function Services({ dark }) {
  const services = [
    {
      icon: "🖥️",
      title: "Full-Stack Web Apps",
      desc: "End-to-end development — from a clean React or Angular frontend to a battle-tested Laravel or ASP.NET Core backend with a solid database architecture.",
      tags: ["React", "Angular", "Laravel", "ASP.NET"],
    },
    {
      icon: "⚡",
      title: "API Development & Integration",
      desc: "Building fast, secure RESTful APIs and integrating third-party services — payment gateways, CRMs, analytics, auth providers — into your product.",
      tags: ["REST API", "Auth", "Payments", "Webhooks"],
    },
    {
      icon: "🗄️",
      title: "Database Design",
      desc: "Designing normalized, optimized schemas in MySQL or SQL Server. I'll make sure your data is structured to scale from day one.",
      tags: ["MySQL", "SQL Server", "Schema Design"],
    },
    {
      icon: "🎨",
      title: "Frontend Development",
      desc: "Pixel-perfect, responsive UIs using React, Angular, or Vue 3. Fast load times, clean component architecture, and great user experience.",
      tags: ["React", "Vue 3", "Angular", "CSS"],
    },
    {
      icon: "🔧",
      title: "Bug Fixing & Optimization",
      desc: "Inherit a messy codebase? I'll audit, fix, and refactor it so it's maintainable, faster, and ready for new features.",
      tags: ["Debugging", "Refactoring", "Performance"],
    },
    {
      icon: "🚀",
      title: "MVP Development",
      desc: "Need to validate your idea fast? I'll help you scope, build, and ship an MVP quickly without cutting corners on quality.",
      tags: ["Rapid Build", "Planning", "Delivery"],
    },
  ];

  return (
    <Section id="services">
      <SectionHeader label="Services" dark={dark}>
        What I can build
        <br />
        <span style={{ color: "#7c5cbf" }}>for you</span>
      </SectionHeader>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1.1rem",
        }}
      >
        {services.map((s, i) => (
          <div
            key={i}
            style={{
              padding: "1.75rem",
              borderRadius: "16px",
              border: `1px solid ${dark ? "rgba(255,255,255,.07)" : "#e2e0ec"}`,
              background: dark ? "rgba(255,255,255,.025)" : "rgba(255,255,255,.75)",
              transition: "border-color .2s, transform .2s, box-shadow .2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(124,92,191,.4)";
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = dark
                ? "0 12px 40px rgba(0,0,0,.4)"
                : "0 12px 40px rgba(0,0,0,.07)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = dark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.06)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div style={{ fontSize: "1.75rem", marginBottom: "1rem", lineHeight: 1 }}>{s.icon}</div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
                fontSize: "1.1rem",
                color: dark ? "#f8f8ff" : "#0a0a12",
                marginBottom: ".6rem",
                lineHeight: 1.3,
              }}
            >
              {s.title}
            </h3>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: ".88rem",
                color: dark ? "rgba(255,255,255,.52)" : "#444",
                lineHeight: 1.7,
                marginBottom: "1.1rem",
              }}
            >
              {s.desc}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {s.tags.map((t) => (
                <span
                  key={t}
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: ".7rem",
                    fontWeight: 500,
                    padding: "4px 10px",
                    borderRadius: "5px",
                    background: dark ? "rgba(124,92,191,.18)" : "#ede8fb",
                    color: dark ? "#c4a8ff" : "#5a3d9e",
                    border: `1px solid ${dark ? "rgba(124,92,191,.3)" : "#c9bcf0"}`,
                    letterSpacing: ".04em",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}