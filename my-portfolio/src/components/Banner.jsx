import { LAYOUT } from "./helpers";

export default function Banner({ dark, t, isRTL }) {
  const b = t.banner;
  const bodyFont  = isRTL ? "'Cairo', sans-serif" : "'DM Sans', sans-serif";
  const titleFont = isRTL ? "'Cairo', sans-serif" : "'Playfair Display', serif";
  const monoFont  = isRTL ? "'Cairo', sans-serif" : "'DM Mono', monospace";

  const tags = ["React.js","Angular","Vue 3","Laravel","ASP.NET Core","MySQL","SQL Server"];

  const downloadcv = () => {
    const link = document.createElement("a");
    link.href = "/oroubAjarmeh-Full-Stack-Web-Developer.pdf";
    link.download = "oroubAjarmeh-Full-Stack-Web-Developer.pdf";
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
  };

  return (
    <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>

      {/* ── Animated blob mesh ── */}
      <style>{`
        @keyframes blob1 { 0%,100%{transform:translate(0,0) scale(1);} 40%{transform:translate(60px,-40px) scale(1.15);} 70%{transform:translate(-30px,50px) scale(0.95);} }
        @keyframes blob2 { 0%,100%{transform:translate(0,0) scale(1);} 35%{transform:translate(-70px,60px) scale(1.2);} 65%{transform:translate(50px,-30px) scale(0.9);} }
        @keyframes blob3 { 0%,100%{transform:translate(0,0) scale(1);} 45%{transform:translate(40px,70px) scale(1.1);} 75%{transform:translate(-60px,-20px) scale(1.05);} }
        @keyframes bannerPulse { 0%,100%{opacity:1;} 50%{opacity:.35;} }
      `}</style>
      <div style={{ position:"absolute", inset:0, zIndex:0, pointerEvents:"none" }}>
        <div style={{ position:"absolute", top:"-10%", left:"-5%", width:"55vw", height:"55vw", maxWidth:"700px", maxHeight:"700px", borderRadius:"50%", background: dark ? "radial-gradient(circle, rgba(124,92,191,.32) 0%, transparent 70%)" : "radial-gradient(circle, rgba(124,92,191,.18) 0%, transparent 70%)", filter:"blur(60px)", animation:"blob1 14s ease-in-out infinite" }} />
        <div style={{ position:"absolute", bottom:"-15%", right:"-8%", width:"50vw", height:"50vw", maxWidth:"640px", maxHeight:"640px", borderRadius:"50%", background: dark ? "radial-gradient(circle, rgba(164,126,232,.25) 0%, transparent 70%)" : "radial-gradient(circle, rgba(164,126,232,.14) 0%, transparent 70%)", filter:"blur(70px)", animation:"blob2 18s ease-in-out infinite" }} />
        <div style={{ position:"absolute", top:"30%", right:"10%", width:"35vw", height:"35vw", maxWidth:"460px", maxHeight:"460px", borderRadius:"50%", background: dark ? "radial-gradient(circle, rgba(100,60,180,.2) 0%, transparent 70%)" : "radial-gradient(circle, rgba(100,60,180,.1) 0%, transparent 70%)", filter:"blur(80px)", animation:"blob3 22s ease-in-out infinite" }} />
      </div>

      <div style={{ position:"relative", zIndex:1, width: "100%", maxWidth: LAYOUT.maxWidth, margin: "0 auto", padding: "clamp(96px,14vw,140px) clamp(1.25rem,5vw,3rem) clamp(60px,8vw,100px)" }}>
        {/* Title */}
        <h1 style={{ fontFamily: titleFont, fontWeight:700, fontSize:"clamp(2.4rem,8vw,5.5rem)", lineHeight: isRTL ? 1.3 : 1.06, letterSpacing: isRTL ? "0" : "clamp(-1px,-0.03em,-2px)", color: dark ? "#f8f8ff" : "#0a0a12", margin:"0 0 1.25rem 0" }}>
          {b.title1}
          <br />
          <span style={{ color:"#7c5cbf" }}>{b.title2}</span>
        </h1>

        {/* Description */}
        <p style={{ fontFamily: bodyFont, fontSize:"clamp(.95rem,2.2vw,1.2rem)", color: dark ? "rgba(255,255,255,.6)" : "#444", lineHeight: isRTL ? 2 : 1.75, maxWidth:"560px", margin:"0 0 2rem 0" }}>
          {isRTL ? "" : "I'm "}<strong style={{ color: dark ? "#f8f8ff" : "#0a0a12" }}>{b.name}</strong>
          {" — "}{b.description}
        </p>

        {/* Tech tags */}
        <div style={{ display:"flex", flexWrap:"wrap", gap:"8px", marginBottom:"2.5rem" }}>
          {tags.map((tag) => (
            <span key={tag} style={{ fontFamily: monoFont, fontSize:".76rem", padding:"4px 12px", borderRadius:"6px", background: dark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.04)", border:`1px solid ${dark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.08)"}`, color: dark ? "rgba(255,255,255,.6)" : "#555", letterSpacing:".03em" }}>
              {tag}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap" }}>
          <button onClick={downloadcv}
            style={{ fontFamily: bodyFont, fontWeight:600, fontSize:"1rem", padding:"14px 28px", borderRadius:"10px", border:"none", cursor:"pointer", background:"linear-gradient(135deg,#7c5cbf 0%,#a47ee8 100%)", color:"#fff", letterSpacing: isRTL ? "0" : ".02em", transition:"transform .15s, box-shadow .15s", boxShadow:"0 4px 20px rgba(124,92,191,.35)" }}
            onMouseEnter={(e) => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 8px 28px rgba(124,92,191,.45)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="0 4px 20px rgba(124,92,191,.35)"; }}>
            {b.cta1}
          </button>
          <a href="#contact"
            style={{ fontFamily: bodyFont, fontWeight:600, fontSize:"1rem", padding:"14px 28px", borderRadius:"10px", border:`2px solid ${dark ? "rgba(255,255,255,.15)" : "#c4bede"}`, background:"transparent", color: dark ? "#f8f8ff" : "#0a0a12", letterSpacing: isRTL ? "0" : ".02em", textDecoration:"none", display:"inline-flex", alignItems:"center", transition:"border-color .2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor="rgba(124,92,191,.5)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor= dark ? "rgba(255,255,255,.15)" : "#c4bede")}>
            {b.cta2}
          </a>
        </div>

      </div>
    </section>
  );
}