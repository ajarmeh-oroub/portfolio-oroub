import { Section, Entry, LedgerRow, LAYOUT, theme, fonts } from "./helpers";

export default function AboutMe({ dark, t, isRTL }) {
  const a = t.about;
  const c = theme(dark);
  const f = fonts(isRTL);

  return (
    <Section id="about">
      <Entry index="02" label={a.label} dark={dark} isRTL={isRTL}>
        {a.title1} {a.title2}
      </Entry>

      <div style={{ maxWidth: LAYOUT.proseMaxWidth }}>
        <p style={{ fontFamily: f.body, fontSize: "1rem", color: c.inkSoft, lineHeight: isRTL ? 2 : 1.8, marginBottom: "1.1rem" }}>
          {a.bio} <strong style={{ color: c.ink, fontWeight: 600 }}>{a.bioStrong}</strong>
        </p>

        <div style={{ margin: "2rem 0 2.5rem" }}>
          {a.stats.map((s) => (
            <LedgerRow key={s.label} label={s.label} value={s.num} dark={dark} isRTL={isRTL} />
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.35rem" }}>
          {a.skills.map((group) => (
            <div key={group.cat} style={{ display: "grid", gridTemplateColumns: isRTL ? "1fr" : "165px 1fr", gap: isRTL ? ".35rem" : "1rem" }}>
              <div style={{ fontFamily: f.mono, fontSize: ".82rem", color: c.stamp, paddingTop: ".1rem" }}>{group.cat}</div>
              <div style={{ fontFamily: f.body, fontSize: ".93rem", color: c.inkSoft, lineHeight: 1.7 }}>{group.items.join(isRTL ? "، " : ", ")}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
