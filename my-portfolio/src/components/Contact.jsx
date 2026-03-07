import { useState } from "react";
import emailjs from "emailjs-com";
import { Section, SectionHeader, Field } from "./helpers";
import useMediaQuery from "../customhooks/useMediaQuery";

export default function Contact({ dark }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const [error, setError] = useState("");
  const isMobile = useMediaQuery("(max-width: 600px)");

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!form.email.match(emailPattern)) { setError("Please enter a valid email address."); return; }
    setError("");
    setStatus("sending");

    emailjs.send("service_or66nvs", "template_byn78oh", {
      from_name: "from portfolio",
      name: form.name, email: form.email,
      reply_to: form.email ,
      message: `${form.message}`,
    }, "-rJ_ERf_0tM3hodn8")
      .then(() => { setStatus("sent"); setForm({ name: "", email: "", message: "" }); })
      .catch(() => setStatus("error"));
  };

  return (
    <Section id="contact" >
      <SectionHeader label="Contact" dark={dark}>
        Let's build something
        <br />
        <span style={{ color: "#7c5cbf" }}>great together</span>
      </SectionHeader>

      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(.95rem, 2vw, 1.05rem)", color: dark ? "rgba(255,255,255,.6)" : "#444", lineHeight: 1.75, marginBottom: "clamp(1.5rem, 4vw, 2.5rem)" }}>
        Got a project in mind? Whether it's a full web app, an API integration,
        or you just want to explore what's possible — I'd love to hear from you.
      </p>

      {status === "sent" ? (
        <div style={{ padding: "3rem 2rem", borderRadius: "16px", border: "1px solid rgba(74,222,128,.3)", background: "rgba(74,222,128,.05)", textAlign: "center" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: ".75rem" }}>✅</div>
          <h3 style={{ color: dark ? "#f8f8ff" : "#0a0a12", marginBottom: ".4rem", fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1.3rem" }}>Message sent!</h3>
          <p style={{ color: dark ? "rgba(255,255,255,.52)" : "#555", fontFamily: "'DM Sans', sans-serif", fontSize: ".92rem" }}>I'll get back to you within 24 hours.</p>
          <button onClick={() => setStatus(null)} style={{ marginTop: "1rem", background: "none", border: "none", color: "#7c5cbf", cursor: "pointer", fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>
            Send another →
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "1.1rem" }}>
            <Field label="Your Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Jane Smith" dark={dark} required />
            <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="jane@company.com" dark={dark} required />
          </div>
          <Field label="Tell me about your project" value={form.message} onChange={(v) => setForm({ ...form, message: v })} placeholder="What are you building? What problem does it solve?" dark={dark} multiline required />

          {error && <p style={{ color: "#f87171", fontFamily: "'DM Sans', sans-serif", fontSize: ".86rem", margin: 0 }}>{error}</p>}
          {status === "error" && <p style={{ color: "#f87171", fontFamily: "'DM Sans', sans-serif", fontSize: ".86rem", margin: 0 }}>Something went wrong. Please try again.</p>}

          <button
            type="submit"
            disabled={status === "sending"}
            style={{
              fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "1rem",
              padding: "15px 32px", borderRadius: "10px", border: "none",
              cursor: status === "sending" ? "not-allowed" : "pointer",
              background: status === "sending" ? "rgba(124,92,191,.4)" : "linear-gradient(135deg,#7c5cbf,#a47ee8)",
              color: "#fff",
              alignSelf: isMobile ? "stretch" : "flex-start",
              width: isMobile ? "100%" : "auto",
              marginTop: ".25rem",
              transition: "opacity .15s, transform .15s",
            }}
            onMouseEnter={(e) => { if (status !== "sending") e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
          >
            {status === "sending" ? "Sending..." : "Send Message →"}
          </button>
        </form>
      )}

      {/* Social */}
      <div style={{ marginTop: "clamp(2rem, 4vw, 3rem)", display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "wrap" }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: ".82rem", color: dark ? "rgba(255,255,255,.35)" : "#777", textTransform: "uppercase", letterSpacing: ".1em" }}>
          Find me on
        </span>
        {[
          { label: "LinkedIn", href: "https://www.linkedin.com/in/oroub-ajarmeh-86493a233" },
          { label: "GitHub", href: "https://github.com/ajarmeh-oroub" },
        ].map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
            style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: ".92rem", color: "#7c5cbf", textDecoration: "none", borderBottom: "1px solid rgba(124,92,191,.3)", paddingBottom: "2px" }}>
            {s.label}
          </a>
        ))}
      </div>
    </Section>
  );
}