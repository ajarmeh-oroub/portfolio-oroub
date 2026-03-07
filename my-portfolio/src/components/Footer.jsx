import { LAYOUT } from "./helpers";

export default function Footer({ dark, t, isRTL }) {
  const bodyFont = isRTL ? "'Cairo', sans-serif" : "'DM Sans', sans-serif";
  const nav = t.nav;

  const links = [
    [nav.home,     "#home"],
    [nav.about,    "#about"],
    [nav.services, "#services"],
    [nav.projects, "#projects"],
    [nav.contact,  "#contact"],
  ];

  return (
    <footer style={{ width: "100%", padding: `clamp(1.5rem,4vw,2.5rem) clamp(1.25rem,5vw,3rem)`, direction: isRTL ? "rtl" : "ltr" }}>
      <div style={{ maxWidth: LAYOUT.maxWidth, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>

        {/* Logo */}
        <a href="#home" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem", color: dark ? "#f8f8ff" : "#0a0a12", textDecoration: "none" }}>
          Oroub<span style={{ color: "#7c5cbf" }}>.</span>
        </a>

        {/* Nav */}
        <nav style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", alignItems: "center" }}>
          {links.map(([label, href]) => (
            <a key={href} href={href}
              style={{ fontFamily: bodyFont, fontSize: ".84rem", color: dark ? "rgba(255,255,255,.4)" : "#555", textDecoration: "none", transition: "color .15s" }}
              onMouseEnter={(e) => (e.target.style.color = "#7c5cbf")}
              onMouseLeave={(e) => (e.target.style.color = dark ? "rgba(255,255,255,.4)" : "#555")}
            >{label}</a>
          ))}
        </nav>

        {/* Copyright */}
        <p style={{ fontFamily: bodyFont, fontSize: ".8rem", color: dark ? "rgba(255,255,255,.25)" : "#888", margin: 0, width: "100%", textAlign: "center", paddingTop: ".5rem" }}>
          © {new Date().getFullYear()} {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}