import { Section, SectionHeader } from "./helpers";

export default function AboutMe({ dark, t, isRTL }) {
  const a = t.about;
  const bodyFont  = isRTL ? "'Cairo', sans-serif" : "'DM Sans', sans-serif";
  const titleFont = isRTL ? "'Cairo', sans-serif" : "'Playfair Display', serif";
  const monoFont  = isRTL ? "'Cairo', sans-serif" : "'DM Mono', monospace";

  return (
    <Section id="about">
      <SectionHeader label={a.label} dark={dark} isRTL={isRTL}>
        {a.title1}<br /><span style={{ color:"#7c5cbf" }}>{a.title2}</span>
      </SectionHeader>

      <p style={{ fontFamily: bodyFont, fontSize:"clamp(.95rem,2vw,1.1rem)", color: dark ? "rgba(255,255,255,.65)" : "#444", lineHeight: isRTL ? 2 : 1.8, maxWidth:"620px", marginBottom:"clamp(2rem,5vw,3.5rem)" }}>
        {a.bio}{" "}<strong style={{ color: dark ? "#f8f8ff" : "#0a0a12" }}>{a.bioStrong}</strong>
      </p>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:"1px", background: dark ? "rgba(255,255,255,.07)" : "#dddae8", borderRadius:"16px", overflow:"hidden", border:`1px solid ${dark ? "rgba(255,255,255,.07)" : "#dddae8"}`, marginBottom:"clamp(2rem,5vw,3.5rem)" }}>
        <style>{`@media(min-width:600px){.stats-inner{grid-template-columns:repeat(4,1fr)!important}}`}</style>
        {a.stats.map((s) => (
          <div key={s.label} style={{ background: dark ? "rgba(12,12,22,.95)" : "rgba(255,255,255,.9)", padding:"clamp(1.25rem,3vw,2rem) 1rem", textAlign:"center" }}>
            <div style={{ fontFamily: titleFont, fontSize:"clamp(1.7rem,4vw,2.2rem)", fontWeight:700, color:"#7c5cbf", lineHeight:1, marginBottom:"6px" }}>{s.num}</div>
            <div style={{ fontFamily: bodyFont, fontSize:".75rem", color: dark ? "rgba(255,255,255,.4)" : "#666", textTransform: isRTL ? "none" : "uppercase", letterSpacing: isRTL ? "0" : ".1em" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:"1rem" }}>
        {a.skills.map((sk) => (
          <div key={sk.cat} style={{ padding:"1.25rem 1.25rem 1rem", borderRadius:"14px", border:`1px solid ${dark ? "rgba(255,255,255,.07)" : "#e2e0ec"}`, background: dark ? "rgba(255,255,255,.025)" : "rgba(255,255,255,.75)" }}>
            <div style={{ fontFamily: monoFont, fontSize:".72rem", color:"#9d7fe3", textTransform: isRTL ? "none" : "uppercase", letterSpacing: isRTL ? "0" : ".14em", marginBottom:".9rem", fontWeight:500 }}>{sk.cat}</div>
            {sk.items.map((it, i) => (
              <div key={it} style={{ fontFamily: bodyFont, fontSize:".9rem", color: dark ? "rgba(255,255,255,.72)" : "#333", padding:"6px 0", borderBottom: i < sk.items.length-1 ? `1px solid ${dark ? "rgba(255,255,255,.05)" : "#ece9f5"}` : "none" }}>{it}</div>
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}