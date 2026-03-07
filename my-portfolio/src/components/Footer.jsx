import { LAYOUT } from "./helpers";

export default function Footer({ dark }) {
  const links = [["Home","#home"],["About","#about"],["Services","#services"],["Projects","#projects"],["Contact","#contact"]];

  return (
    <footer
      style={{
        width: "100%",
        padding: `clamp(1.5rem, 4vw, 2.5rem) clamp(1.25rem, 5vw, 3rem)`,
      }}
    >
      <div
        style={{
          maxWidth: LAYOUT.maxWidth,
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: "1.1rem",
            color: dark ? "#f8f8ff" : "#0a0a12",
            textDecoration: "none",
          }}
        >
          Oroub<span style={{ color: "#7c5cbf" }}>.</span>
        </a>

        {/* Nav */}
        <nav style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", alignItems: "center" }}>
          {links.map(([l, h]) => (
            <a key={l} href={h}
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: ".84rem", color: dark ? "rgba(255,255,255,.4)" : "#555", textDecoration: "none", transition: "color .15s" }}
              onMouseEnter={(e) => (e.target.style.color = "#7c5cbf")}
              onMouseLeave={(e) => (e.target.style.color = dark ? "rgba(255,255,255,.4)" : "#555")}
            >
              {l}
            </a>
          ))}
        </nav>

        {/* Copyright — full width row at bottom */}
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: ".8rem",
            color: dark ? "rgba(255,255,255,.25)" : "#888",
            margin: 0,
            width: "100%",
            textAlign: "center",
            paddingTop: ".5rem",
          }}
        >
          © {new Date().getFullYear()} Oroub Ajarmeh · Full-Stack Web Developer
        </p>
      </div>
    </footer>
  );
}