// ─── DESIGN TOKENS ─────────────────────────────────────────────────────────────
// Single source of truth for layout, spacing, and typography.
// Every component imports from here — change once, updates everywhere.

export const LAYOUT = {
  maxWidth: "1000px",       // all sections align to this
  sectionPadding: "clamp(60px, 10vw, 120px) clamp(1.25rem, 5vw, 3rem)",
  gap: "clamp(60px, 8vw, 100px)", // spacing between sections
};

// ─── SECTION WRAPPER ───────────────────────────────────────────────────────────
// Wrap every section in this for consistent centering + spacing
export function Section({ id, children, style = {} }) {
  return (
    <section
      id={id}
      style={{
        padding: LAYOUT.sectionPadding,
        maxWidth: LAYOUT.maxWidth,
        margin: "0 auto",
        width: "100%",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

// ─── SECTION HEADER ────────────────────────────────────────────────────────────
export function SectionHeader({ label, dark, children }) {
  return (
    <div style={{ marginBottom: "clamp(2rem, 5vw, 3.5rem)" }}>
      <Label dark={dark}>{label}</Label>
      <h2 style={sectionTitle(dark)}>{children}</h2>
    </div>
  );
}

// ─── LABEL ─────────────────────────────────────────────────────────────────────
export function Label({ dark, children }) {
  return (
    <div
      style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: ".72rem",
        color: "#9d7fe3",
        textTransform: "uppercase",
        letterSpacing: ".16em",
        fontWeight: 500,
        marginBottom: ".75rem",
      }}
    >
      {children}
    </div>
  );
}

// ─── SECTION TITLE ─────────────────────────────────────────────────────────────
export function sectionTitle(dark) {
  return {
    fontFamily: "'Playfair Display', 'Georgia', serif",
    fontWeight: 700,
    fontSize: "clamp(1.9rem, 5vw, 3.2rem)",
    lineHeight: 1.1,
    letterSpacing: "-1px",
    color: dark ? "#f8f8ff" : "#0a0a12",
    margin: 0,
  };
}

// ─── FORM FIELD ────────────────────────────────────────────────────────────────
export function Field({ label, value, onChange, placeholder, dark, multiline, type = "text", required }) {
  const base = {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "10px",
    border: `1px solid ${dark ? "rgba(255,255,255,.1)" : "#d0cedc"}`,
    background: dark ? "rgba(255,255,255,.04)" : "rgba(255,255,255,.8)",
    color: dark ? "#f8f8ff" : "#0a0a12",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: ".95rem",
    outline: "none",
    boxSizing: "border-box",
    resize: multiline ? "vertical" : undefined,
    minHeight: multiline ? "140px" : undefined,
    transition: "border-color .2s",
  };
  return (
    <div>
      <label
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: ".82rem",
          fontWeight: 500,
          color: dark ? "rgba(255,255,255,.5)" : "#444",
          display: "block",
          marginBottom: "6px",
          letterSpacing: ".02em",
        }}
      >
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
export function navBtn(side) {
  return {
    position: "absolute",
    top: "50%",
    [side]: "12px",
    transform: "translateY(-50%)",
    background: "rgba(0,0,0,.6)",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    cursor: "pointer",
    color: "#fff",
    fontSize: "1.4rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backdropFilter: "blur(4px)",
    zIndex: 2,
    padding: 0,
    lineHeight: 1,
  };
}

// ─── DIVIDER ───────────────────────────────────────────────────────────────────
export function Divider({ dark }) {
  return (
    <div
      style={{
        maxWidth: LAYOUT.maxWidth,
        margin: "0 auto",
        padding: "0 clamp(1.25rem, 5vw, 3rem)",
      }}
    >
      <div
        style={{
          height: "1px",
          background: dark
            ? "linear-gradient(to right, transparent, rgba(255,255,255,.08), transparent)"
            : "linear-gradient(to right, transparent, #d8d5e8, transparent)",
        }}
      />
    </div>
  );
}

// ─── GLOBAL STYLES ─────────────────────────────────────────────────────────────
export function GlobalStyles({ dark }) {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }

      body, #root {
        margin: 0;
        padding: 0;
        min-height: 100vh;
        font-family: 'DM Sans', sans-serif;
        -webkit-font-smoothing: antialiased;
        background: ${dark ? "#0a0a12" : "#ede8f8"};
        transition: background .4s;
      }

      ::selection { background: rgba(124,92,191,.3); }
      ::-webkit-scrollbar { width: 6px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: rgba(124,92,191,.4); border-radius: 3px; }

      input::placeholder, textarea::placeholder {
        color: ${dark ? "rgba(255,255,255,.22)" : "#aaa"};
      }
      input:focus, textarea:focus {
        border-color: rgba(124,92,191,.5) !important;
        box-shadow: 0 0 0 3px rgba(124,92,191,.1);
      }
    `}</style>
  );
}