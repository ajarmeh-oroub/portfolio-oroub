import { Section, SectionHeader } from "./helpers";

export default function Services({ dark, t, isRTL }) {
  const s = t.services;
  const bodyFont  = isRTL ? "'Cairo', sans-serif" : "'DM Sans', sans-serif";
  const titleFont = isRTL ? "'Cairo', sans-serif" : "'Playfair Display', serif";
  const monoFont  = isRTL ? "'Cairo', sans-serif" : "'DM Mono', monospace";

  return (
    <Section id="services">
      <SectionHeader label={s.label} dark={dark} isRTL={isRTL}>
        {s.title1}<br /><span style={{ color:"#7c5cbf" }}>{s.title2}</span>
      </SectionHeader>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:"1.1rem" }}>
        {s.items.map((item, i) => (
          <div key={i}
            style={{ padding:"1.75rem", borderRadius:"16px", border:`1px solid ${dark ? "rgba(255,255,255,.07)" : "#e2e0ec"}`, background: dark ? "rgba(255,255,255,.025)" : "rgba(255,255,255,.75)", transition:"border-color .2s, transform .2s, box-shadow .2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor="rgba(124,92,191,.4)"; e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow= dark ? "0 12px 40px rgba(0,0,0,.4)" : "0 12px 40px rgba(0,0,0,.07)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor= dark ? "rgba(255,255,255,.07)" : "#e2e0ec"; e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}
          >
            <div style={{ fontSize:"1.75rem", marginBottom:"1rem", lineHeight:1 }}>{item.icon}</div>
            <h3 style={{ fontFamily: titleFont, fontWeight:600, fontSize:"1.1rem", color: dark ? "#f8f8ff" : "#0a0a12", marginBottom:".6rem", lineHeight: isRTL ? 1.6 : 1.3 }}>{item.title}</h3>
            <p style={{ fontFamily: bodyFont, fontSize:".88rem", color: dark ? "rgba(255,255,255,.52)" : "#444", lineHeight: isRTL ? 2 : 1.7, marginBottom:"1.1rem" }}>{item.desc}</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:"6px" }}>
              {item.tags.map((tag) => (
                <span key={tag} style={{ fontFamily: monoFont, fontSize:".7rem", fontWeight:500, padding:"4px 10px", borderRadius:"5px", background: dark ? "rgba(124,92,191,.18)" : "#ede8fb", color: dark ? "#c4a8ff" : "#5a3d9e", border:`1px solid ${dark ? "rgba(124,92,191,.3)" : "#c9bcf0"}`, letterSpacing: isRTL ? "0" : ".04em" }}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}