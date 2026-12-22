import { Section, Entry, Tag, LAYOUT, theme, fonts } from "./helpers";

export default function Services({ dark, t, isRTL }) {
  const s = t.services;
  const c = theme(dark);
  const f = fonts(isRTL);

  return (
    <Section id="services" maxWidth={LAYOUT.wideMaxWidth}>
      <Entry index="03" label={s.label} dark={dark} isRTL={isRTL}>
        {s.title1} {s.title2}
      </Entry>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
          gap: "1px",
          background: c.line,
          border: `1px solid ${c.line}`,
        }}
      >
        {s.items.map((item) => (
          <div key={item.title} style={{ background: c.paper, padding: "1.6rem 1.5rem", display: "flex", flexDirection: "column" }}>
            <h3 style={{ fontFamily: f.display, fontWeight: 700, fontSize: "1.05rem", color: c.ink, marginBottom: ".6rem" }}>
              {item.title}
            </h3>
            <p style={{ fontFamily: f.body, fontSize: ".92rem", color: c.inkSoft, lineHeight: isRTL ? 2 : 1.7, marginBottom: "1rem", flex: 1 }}>
              {item.desc}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {item.tags.map((tag) => (
                <Tag key={tag} dark={dark} isRTL={isRTL}>{tag}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
