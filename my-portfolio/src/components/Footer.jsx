import { LAYOUT, theme, fonts } from "./helpers";

export default function Footer({ dark, t, isRTL }) {
  const c = theme(dark);
  const f = fonts(isRTL);
  const nav = t.nav;

  const links = [
    [nav.home, "#home"],
    [nav.about, "#about"],
    [nav.services, "#services"],
    [nav.projects, "#projects"],
    [nav.contact, "#contact"],
  ];

  return (
    <footer style={{ width: "100%", padding: "clamp(1.5rem,4vw,2.5rem) clamp(1.25rem,5vw,2.5rem)", direction: isRTL ? "rtl" : "ltr" }}>
      <div style={{ maxWidth: LAYOUT.maxWidth, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
        <a href="#home" style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700, fontSize: "1rem", color: c.ink, textDecoration: "none" }}>
          OA<span style={{ color: c.stamp }}>.</span>
        </a>

        <nav style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", alignItems: "center" }}>
          {links.map(([label, href]) => (
            <a key={href} href={href} style={{ fontFamily: f.mono, fontSize: ".8rem", color: c.inkSoft, textDecoration: "none" }}>
              {label}
            </a>
          ))}
        </nav>

        <p style={{ fontFamily: f.mono, fontSize: ".76rem", color: c.inkFaint, margin: 0, width: "100%", textAlign: "center", paddingTop: ".5rem" }}>
          {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
