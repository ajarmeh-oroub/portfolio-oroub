import { Section, Entry, LAYOUT, theme, fonts } from "./helpers";

export default function Contact({ dark, t, isRTL }) {
  const k = t.contact;
  const c = theme(dark);
  const f = fonts(isRTL);

  const linkStyle = {
    fontFamily: f.mono,
    fontSize: "1rem",
    color: c.ink,
    textDecoration: "none",
    borderBottom: `1px solid ${c.line}`,
    paddingBottom: "2px",
  };

  return (
    <Section id="contact">
      <Entry index="05" label={k.label} dark={dark} isRTL={isRTL}>
        {k.title1} {k.title2}
      </Entry>

      <div style={{ maxWidth: LAYOUT.proseMaxWidth }}>
        <p style={{ fontFamily: f.body, fontSize: "1rem", color: c.inkSoft, lineHeight: isRTL ? 2 : 1.8, marginBottom: "2.25rem" }}>
          {k.intro}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <a href="mailto:ajarmehoroub12@gmail.com" style={linkStyle}>ajarmehoroub12@gmail.com</a>
          <a href="https://www.linkedin.com/in/oroub-ajarmeh-86493a233" target="_blank" rel="noreferrer" style={linkStyle}>LinkedIn</a>
          <a href="https://github.com/ajarmeh-oroub" target="_blank" rel="noreferrer" style={linkStyle}>GitHub</a>
        </div>
      </div>
    </Section>
  );
}
