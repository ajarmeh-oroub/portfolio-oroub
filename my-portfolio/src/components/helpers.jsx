// ─── DESIGN TOKENS ─────────────────────────────────────────────────────────────
// "The Ledger" — a portfolio framed as an evaluator's record: entries, evidence,
// verdicts. Every structural device below (entry numbers, rule lines, the
// evidence table) carries real information rather than decorating the page.

export const LAYOUT = {
  // Every section's outer edge — all sections share this so the page reads as
  // one consistent column on desktop instead of each block having its own
  // width. Prose inside a section (a bio paragraph, the contact links) gets
  // its own narrower reading measure nested inside, via proseMaxWidth.
  maxWidth: "1040px",
  proseMaxWidth: "640px",
  sectionPadding: "clamp(56px, 8vw, 84px) clamp(1.25rem, 5vw, 2.5rem)",
};

export function theme(dark) {
  return dark
    ? {
        paper: "#14160F",
        paperRaised: "#1B1E15",
        ink: "#ECEEE2",
        inkSoft: "rgba(236,238,226,.58)",
        inkFaint: "rgba(236,238,226,.34)",
        line: "rgba(236,238,226,.16)",
        stamp: "#8FC3A3",
        stampBg: "rgba(143,195,163,.12)",
        flag: "#D3A565",
      }
    : {
        paper: "#F7F6F2",
        paperRaised: "#DEDBCD",
        ink: "#242420",
        inkSoft: "#4B4C43",
        inkFaint: "#676858",
        line: "rgba(36,36,32,.16)",
        stamp: "#335042",
        stampBg: "rgba(51,80,66,.08)",
        flag: "#8A5A2B",
      };
}

export function fonts(isRTL) {
  return {
    display: isRTL ? "'IBM Plex Sans Arabic', sans-serif" : "'IBM Plex Mono', monospace",
    body: isRTL ? "'IBM Plex Sans Arabic', sans-serif" : "'Source Serif 4', serif",
    mono: isRTL ? "'IBM Plex Sans Arabic', sans-serif" : "'IBM Plex Mono', monospace",
  };
}

// ─── SECTION WRAPPER ───────────────────────────────────────────────────────────
export function Section({ id, children, style = {}, maxWidth = LAYOUT.maxWidth }) {
  return (
    <section
      id={id}
      style={{
        padding: LAYOUT.sectionPadding,
        maxWidth,
        margin: "0 auto",
        width: "100%",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

// ─── ENTRY HEADER ──────────────────────────────────────────────────────────────
// A section's position in the page is a genuine sequence, so the index is real
// information (like a page or file number), not decoration.
export function Entry({ index, label, dark, isRTL, children }) {
  const t = theme(dark);
  const f = fonts(isRTL);
  return (
    <div style={{ marginBottom: "clamp(1.5rem, 3vw, 2.25rem)", display: "flex", gap: "1rem", alignItems: "baseline" }}>
      <span style={{ fontFamily: f.mono, fontSize: ".8rem", color: t.inkFaint, flexShrink: 0, minWidth: "1.6rem" }}>{index}</span>
      <div>
        <div style={{ fontFamily: f.mono, fontSize: ".78rem", color: t.stamp, marginBottom: ".4rem" }}>{label}</div>
        <h2 style={{ fontFamily: f.display, fontWeight: 700, fontSize: "clamp(1.55rem, 4vw, 2.15rem)", lineHeight: 1.2, letterSpacing: isRTL ? "0" : "-.01em", color: t.ink, margin: 0 }}>
          {children}
        </h2>
      </div>
    </div>
  );
}

// ─── RULE (hairline divider — a ledger rule, not a decorative fade) ───────────
export function Rule({ dark }) {
  const t = theme(dark);
  return (
    <div style={{ maxWidth: LAYOUT.maxWidth, margin: "0 auto", padding: "0 clamp(1.25rem, 5vw, 2.5rem)" }}>
      <div style={{ height: "1px", background: t.line }} />
    </div>
  );
}

// ─── LEDGER ROW ────────────────────────────────────────────────────────────────
// A label/value table row — used for stats and for real evaluation results.
// This replaces the stat-card grid with something that reads as a record, not
// a decoration.
export function LedgerRow({ label, value, dark, isRTL, note }) {
  const t = theme(dark);
  const f = fonts(isRTL);
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "1rem", padding: ".6rem 0", borderBottom: `1px solid ${t.line}` }}>
      <span style={{ fontFamily: f.body, fontSize: ".92rem", color: t.inkSoft }}>{label}{note ? <span style={{ fontFamily: f.mono, fontSize: ".74rem", color: t.inkFaint }}> — {note}</span> : null}</span>
      <span style={{ fontFamily: f.mono, fontSize: "1rem", fontWeight: 600, color: t.stamp, flexShrink: 0, whiteSpace: "nowrap" }}>{value}</span>
    </div>
  );
}

// ─── TAG (plain inline annotation, not a tinted pill) ─────────────────────────
export function Tag({ children, dark, isRTL }) {
  const t = theme(dark);
  const f = fonts(isRTL);
  return (
    <span style={{ fontFamily: f.mono, fontSize: ".74rem", color: t.inkSoft, border: `1px solid ${t.line}`, borderRadius: "3px", padding: "2px 8px" }}>
      {children}
    </span>
  );
}

// ─── FORM FIELD (ruled line, not a boxed input) ───────────────────────────────
export function Field({ label, value, onChange, placeholder, dark, isRTL, multiline, type = "text", required }) {
  const t = theme(dark);
  const f = fonts(isRTL);
  const base = {
    width: "100%",
    padding: "10px 2px",
    border: "none",
    borderBottom: `1px solid ${t.line}`,
    borderRadius: 0,
    background: "transparent",
    color: t.ink,
    fontFamily: f.body,
    fontSize: "1rem",
    outline: "none",
    boxSizing: "border-box",
    resize: multiline ? "vertical" : undefined,
    minHeight: multiline ? "120px" : undefined,
    transition: "border-color .15s",
  };
  return (
    <div>
      <label style={{ fontFamily: f.mono, fontSize: ".78rem", color: t.inkSoft, display: "block", marginBottom: "8px" }}>
        {label}
      </label>
      {multiline ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} required={required} style={base} />
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} required={required} style={base} />
      )}
    </div>
  );
}

// ─── CAROUSEL NAV BUTTON ───────────────────────────────────────────────────────
export function navBtn(side, t) {
  return {
    position: "absolute",
    top: "50%",
    [side]: "12px",
    transform: "translateY(-50%)",
    background: t.paper,
    border: `1px solid ${t.line}`,
    borderRadius: "50%",
    width: "38px",
    height: "38px",
    cursor: "pointer",
    color: t.ink,
    fontSize: "1.3rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
    padding: 0,
    lineHeight: 1,
  };
}

// ─── GLOBAL STYLES ─────────────────────────────────────────────────────────────
export function GlobalStyles({ dark }) {
  const t = theme(dark);
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,500;8..60,600&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }

      @media (prefers-reduced-motion: reduce) {
        html { scroll-behavior: auto; }
        *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
      }

      body, #root {
        margin: 0;
        padding: 0;
        min-height: 100vh;
        font-family: 'Source Serif 4', serif;
        -webkit-font-smoothing: antialiased;
        background: ${t.paper};
        color: ${t.ink};
        transition: background .3s, color .3s;
      }

      ::selection { background: ${t.stampBg}; color: ${t.ink}; }
      ::-webkit-scrollbar { width: 8px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: ${t.line}; border-radius: 0; }

      input::placeholder, textarea::placeholder { color: ${t.inkFaint}; }
      input:focus, textarea:focus { border-color: ${t.stamp} !important; }

      a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible {
        outline: 2px solid ${t.stamp};
        outline-offset: 2px;
      }
    `}</style>
  );
}
