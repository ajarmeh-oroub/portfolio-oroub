import { useState } from "react";
import { Section, SectionHeader, navBtn } from "./helpers";
import useMediaQuery from "../customhooks/useMediaQuery";

export default function LatestProjects({ dark, t, isRTL }) {
  const [active, setActive] = useState(null);
  const [slide, setSlide] = useState(0);
  const isMobile = useMediaQuery("(max-width: 640px)");
  const p = t.projects;
  const bodyFont  = isRTL ? "'Cairo', sans-serif" : "'DM Sans', sans-serif";
  const titleFont = isRTL ? "'Cairo', sans-serif" : "'Playfair Display', serif";
  const monoFont  = isRTL ? "'Cairo', sans-serif" : "'DM Mono', monospace";

  const openModal = (proj) => { setActive(proj); setSlide(0); };
  const closeModal = () => setActive(null);

  return (
    <Section id="projects">
      <SectionHeader label={p.label} dark={dark} isRTL={isRTL}>
        {p.title1}<br /><span style={{ color:"#7c5cbf" }}>{p.title2}</span>
      </SectionHeader>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,440px),1fr))", gap:"1.25rem" }}>
        {p.items.map((proj) => (
          <div key={proj.id}
            style={{ borderRadius:"18px", overflow:"hidden", border:`1px solid ${dark ? "rgba(255,255,255,.07)" : "#e2e0ec"}`, background: dark ? "rgba(255,255,255,.025)" : "rgba(255,255,255,.85)", transition:"transform .2s, box-shadow .2s", cursor:"pointer", display:"flex", flexDirection:"column" }}
            onClick={() => openModal(proj)}
            onMouseEnter={(e) => { e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow= dark ? "0 20px 50px rgba(0,0,0,.5)" : "0 20px 50px rgba(0,0,0,.08)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}
          >
            <div style={{ height:"200px", overflow:"hidden", background: dark ? "#1a1a2e" : "#f0f0f5", position:"relative", flexShrink:0 }}>
              <img src={proj.images[0]} alt={`${proj.title} - ${t.a11y.projectAlt}`} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />
              <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(0,0,0,.45) 0%,transparent 55%)" }} />
            </div>
            <div style={{ padding:"1.4rem", display:"flex", flexDirection:"column", flex:1 }}>
              <div style={{ fontFamily: monoFont, fontSize:".68rem", color:"#9d7fe3", textTransform: isRTL ? "none" : "uppercase", letterSpacing: isRTL ? "0" : ".12em", marginBottom:".4rem" }}>{proj.subtitle}</div>
              <h3 style={{ fontFamily: titleFont, fontSize:"1.25rem", fontWeight:700, color: dark ? "#f8f8ff" : "#0a0a12", marginBottom:".6rem", lineHeight: isRTL ? 1.6 : 1.2 }}>{proj.title}</h3>
              <p style={{ fontFamily: bodyFont, fontSize:".88rem", color: dark ? "rgba(255,255,255,.52)" : "#444", lineHeight: isRTL ? 2 : 1.65, marginBottom:"1rem", flex:1 }}>{proj.desc}</p>
              <div style={{ display:"flex", flexWrap:"wrap", gap:"6px", marginBottom:"1rem" }}>
                {proj.tech.map((tag) => (
                  <span key={tag} style={{ fontFamily: monoFont, fontSize:".68rem", padding:"3px 10px", borderRadius:"5px", background:"rgba(124,92,191,.1)", color:"#9d7fe3" }}>{tag}</span>
                ))}
              </div>
              <span style={{ fontFamily: bodyFont, fontSize:".86rem", fontWeight:600, color:"#7c5cbf" }}>{p.viewScreenshots}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {active && (
        <div style={{ position:"fixed", inset:0, zIndex:200, background:"rgba(0,0,0,.85)", display:"flex", alignItems:"center", justifyContent:"center", padding:"1rem", backdropFilter:"blur(6px)" }} onClick={closeModal}>
          <div style={{ background: dark ? "#13131f" : "#fff", borderRadius:"20px", maxWidth:"780px", width:"100%", maxHeight:"90vh", overflow:"auto", padding: isMobile ? "1.25rem" : "2rem", direction: isRTL ? "rtl" : "ltr" }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"1.25rem" }}>
              <div>
                <div style={{ fontFamily: monoFont, fontSize:".68rem", color:"#9d7fe3", letterSpacing: isRTL ? "0" : ".12em", textTransform: isRTL ? "none" : "uppercase", marginBottom:".3rem" }}>{active.subtitle}</div>
                <h3 style={{ fontFamily: titleFont, fontWeight:700, fontSize: isMobile ? "1.25rem" : "1.55rem", color: dark ? "#f8f8ff" : "#0a0a12", margin:0 }}>{active.title}</h3>
              </div>
              <button onClick={closeModal} aria-label={t.a11y.closeModal} style={{ background:"none", border:"none", fontSize:"1.5rem", cursor:"pointer", color: dark ? "rgba(255,255,255,.5)" : "#555", lineHeight:1, flexShrink:0, marginInlineStart:"1rem", padding:0 }}>✕</button>
            </div>
            <div style={{ position:"relative", marginBottom:"1rem", borderRadius:"12px", overflow:"hidden", background: dark ? "#0a0a14" : "#f0f0f5", height: isMobile ? "210px" : "370px" }}>
              <img src={active.images[slide]} alt={`${t.a11y.slideAlt} ${slide+1}`} style={{ width:"100%", height:"100%", objectFit:"contain" }} />
              <button onClick={(e) => { e.stopPropagation(); setSlide((s) => (s-1+active.images.length)%active.images.length); }} style={navBtn(isRTL ? "right" : "left")}>‹</button>
              <button onClick={(e) => { e.stopPropagation(); setSlide((s) => (s+1)%active.images.length); }} style={navBtn(isRTL ? "left" : "right")}>›</button>
              <div style={{ position:"absolute", bottom:10, right:12, fontFamily: monoFont, fontSize:".7rem", color:"rgba(255,255,255,.8)", background:"rgba(0,0,0,.5)", padding:"3px 9px", borderRadius:"20px" }}>{slide+1} / {active.images.length}</div>
            </div>
            <div style={{ display:"flex", gap:"5px", justifyContent:"center", marginBottom:"1.25rem", flexWrap:"wrap" }}>
              {active.images.slice(0,12).map((_,i) => (
                <button key={i} onClick={(e) => { e.stopPropagation(); setSlide(i); }} style={{ width: i===slide ? 20 : 7, height:7, borderRadius:4, border:"none", cursor:"pointer", transition:"width .2s", background: i===slide ? "#7c5cbf" : (dark ? "rgba(255,255,255,.2)" : "rgba(0,0,0,.14)"), padding:0, flexShrink:0 }} />
              ))}
            </div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:"6px" }}>
              {active.tech.map((tag) => (
                <span key={tag} style={{ fontFamily: monoFont, fontSize:".72rem", padding:"4px 12px", borderRadius:"6px", background:"rgba(124,92,191,.1)", color:"#9d7fe3" }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}