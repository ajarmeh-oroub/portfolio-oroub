// Banner is full-viewport so it doesn't use the shared Section wrapper —
// but it does respect the same horizontal padding and maxWidth.
import { LAYOUT } from "./helpers";

export default function Banner({ dark }) {
  const downloadcv = () => {
    const link = document.createElement("a");
    link.href = "/oroubAjarmeh-Full-Stack-Web-Developer.pdf";
    link.download = "oroubAjarmeh-Full-Stack-Web-Developer.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const tags = ["React.js", "Angular", "Vue 3", "Laravel", "ASP.NET Core", "MySQL", "SQL Server"];

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",         // vertically center content
      }}
    >
      {/* inner constrained to same maxWidth as all other sections */}
      <div
        style={{
          width: "100%",
          maxWidth: LAYOUT.maxWidth,
          margin: "0 auto",
          padding: "clamp(96px, 14vw, 140px) clamp(1.25rem, 5vw, 3rem) clamp(60px, 8vw, 100px)",
        }}
      >
        <h1
          style={{
            fontFamily: "'Playfair Display', 'Georgia', serif",
            fontWeight: 700,
            fontSize: "clamp(2.4rem, 8vw, 5.5rem)",
            lineHeight: 1.06,
            letterSpacing: "clamp(-1px, -0.03em, -2px)",
            color: dark ? "#f8f8ff" : "#0a0a12",
            margin: "0 0 1.25rem 0",
          }}
        >
          Full-Stack
          <br />
          <span style={{ color: "#7c5cbf" }}>Web Developer</span>
        </h1>

        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(.95rem, 2.2vw, 1.2rem)",
            color: dark ? "rgba(255,255,255,.6)" : "#444",
            lineHeight: 1.75,
            maxWidth: "560px",
            margin: "0 0 2rem 0",
          }}
        >
          I'm{" "}
          <strong style={{ color: dark ? "#f8f8ff" : "#0a0a12" }}>Oroub Ajarmeh</strong>
          {" "}— I build scalable, production-ready web applications from
          pixel-perfect frontends to robust backend APIs. 2 years of experience
          shipping real products.
        </p>

        {/* Tech tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "2.5rem" }}>
          {tags.map((t) => (
            <span
              key={t}
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: ".76rem",
                padding: "4px 12px",
                borderRadius: "6px",
                background: dark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.04)",
                border: `1px solid ${dark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.08)"}`,
                color: dark ? "rgba(255,255,255,.6)" : "#555",
                letterSpacing: ".03em",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button
            onClick={downloadcv}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600,
              fontSize: "1rem",
              padding: "14px 28px",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              background: "linear-gradient(135deg, #7c5cbf 0%, #a47ee8 100%)",
              color: "#fff",
              letterSpacing: ".02em",
              transition: "transform .15s, box-shadow .15s",
              boxShadow: "0 4px 20px rgba(124,92,191,.35)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 28px rgba(124,92,191,.45)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(124,92,191,.35)";
            }}
          >
            Download Resume
          </button>
          <a
            href="#contact"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600,
              fontSize: "1rem",
              padding: "14px 28px",
              borderRadius: "10px",
              border: `2px solid ${dark ? "rgba(255,255,255,.15)" : "#c4bede"}`,
              background: "transparent",
              color: dark ? "#f8f8ff" : "#0a0a12",
              letterSpacing: ".02em",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              transition: "border-color .2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(124,92,191,.5)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = dark ? "rgba(255,255,255,.15)" : "#c4bede")}
          >
            Let's Talk →
          </a>
        </div>

        <style>{`@keyframes bannerPulse { 0%,100%{opacity:1;} 50%{opacity:.35;} }`}</style>
      </div>
    </section>
  );
}