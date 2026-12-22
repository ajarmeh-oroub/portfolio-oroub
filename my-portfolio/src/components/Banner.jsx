import { LAYOUT, theme, fonts, Tag } from "./helpers";

export default function Banner({ dark, t, isRTL }) {
  const b = t.banner;
  const c = theme(dark);
  const f = fonts(isRTL);

  const downloadcv = () => {
    const link = document.createElement("a");
    link.href = "/oroub-ajarmeh-cv.pdf";
    link.download = "Oroub Ajarmeh - CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const gridLine = dark ? "rgba(236,238,226,.05)" : "rgba(27,29,21,.05)";

  return (
    <section id="home" style={{ position: "relative", overflow: "hidden" }}>
      {/* Quiet ledger-grid texture — static, not animated */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `repeating-linear-gradient(to bottom, ${gridLine} 0, ${gridLine} 1px, transparent 1px, transparent 2.6rem)`,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          maxWidth: LAYOUT.maxWidth,
          margin: "0 auto",
          padding: "clamp(64px,11vw,108px) clamp(1.25rem,5vw,2.5rem) clamp(56px,8vw,88px)",
          direction: isRTL ? "rtl" : "ltr",
        }}
      >
        <p style={{ fontFamily: f.mono, fontSize: ".82rem", color: c.inkSoft, margin: "0 0 1.5rem 0" }}>
          {b.status}
        </p>

        <h1
          style={{
            fontFamily: f.display,
            fontWeight: 700,
            fontSize: "clamp(2rem,6.5vw,3.4rem)",
            lineHeight: isRTL ? 1.4 : 1.15,
            letterSpacing: isRTL ? "0" : "-.015em",
            color: c.ink,
            margin: "0 0 1.4rem 0",
          }}
        >
          {b.title1}
          <br />
          {b.title2}
        </h1>

        <p style={{ fontFamily: f.body, fontSize: "clamp(1rem,2.2vw,1.15rem)", color: c.inkSoft, lineHeight: isRTL ? 2 : 1.75, maxWidth: LAYOUT.proseMaxWidth, margin: "0 0 2rem 0" }}>
          {b.description}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "2.25rem" }}>
          {b.tags.map((tag) => (
            <Tag key={tag} dark={dark} isRTL={isRTL}>{tag}</Tag>
          ))}
        </div>

        <div style={{ display: "flex", gap: ".85rem", flexWrap: "wrap" }}>
          <button
            onClick={downloadcv}
            style={{
              fontFamily: f.mono,
              fontWeight: 600,
              fontSize: ".92rem",
              padding: "13px 24px",
              borderRadius: "4px",
              border: "none",
              cursor: "pointer",
              background: c.ink,
              color: c.paper,
            }}
          >
            {b.cta1}
          </button>
          <a
            href="#contact"
            style={{
              fontFamily: f.mono,
              fontWeight: 600,
              fontSize: ".92rem",
              padding: "13px 24px",
              borderRadius: "4px",
              border: `1px solid ${c.line}`,
              background: "transparent",
              color: c.ink,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            {b.cta2}
          </a>
        </div>
      </div>
    </section>
  );
}
