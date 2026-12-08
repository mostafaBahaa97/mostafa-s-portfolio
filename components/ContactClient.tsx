"use client";
import { motion } from "framer-motion";
import { HiMail, HiLocationMarker, HiPhone } from "react-icons/hi";
import { FaWhatsapp, FaGithub, FaLinkedin } from "react-icons/fa";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

export default function ContactClient() {
  const contacts = [
    { icon: HiMail, label: "Email", value: "mostafa.bahaaeldin.dev@gmail.com", href: "mailto:mostafa.bahaaeldin.dev@gmail.com", color: "#6c63ff" },
    { icon: FaWhatsapp, label: "WhatsApp", value: "+20 100 780 9902", href: "https://wa.me/201007809902", color: "#25D366" },
    { icon: HiPhone, label: "Phone", value: "+20 100 780 9902", href: "tel:+201007809902", color: "#43e97b" },
    { icon: HiLocationMarker, label: "Location", value: "Alexandria, Egypt", href: "#", color: "#ff6584" },
  ];

  const socials = [
    { icon: FaGithub,   href: "https://github.com/mostafaBahaa97",   label: "GitHub" },
    { icon: FaLinkedin, href: "https://www.linkedin.com/in/mostafabahaaeldin-dev/", label: "LinkedIn" },
    { icon: FaWhatsapp, href: "https://wa.me/201007809902",        label: "WhatsApp" },
  ];

  return (
    <div style={{ minHeight: "100vh", paddingTop: 90, paddingBottom: 80, position: "relative", overflow: "hidden" }}>
      <div className="orb" style={{ width: 500, height: 500, background: "rgba(108,99,255,0.08)", top: -100, right: -150 }} />

      <div className="contact-container">
        {/* Header */}
        <motion.div {...fadeUp()} style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="section-tag">Get in Touch</span>
          <h1 className="contact-title">
            Let&apos;s <span className="accent-text">Connect</span>
          </h1>
          <p style={{ fontSize: 16, color: "var(--text-muted)", maxWidth: 460, margin: "0 auto", lineHeight: 1.8 }}>
            Have a project in mind? Want to collaborate? Or just want to say hi? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Left – Contact info */}
          <div>
            <motion.div {...fadeUp(0.1)} style={{ marginBottom: 28 }}>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Contact Info</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {contacts.map(({ icon: Icon, label, value, href, color }) => (
                  <a key={label} href={href} style={{ textDecoration: "none" }}>
                    <motion.div whileHover={{ x: 4 }} className="card" style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 14 }}>
                      <div style={{ width: 42, height: 42, borderRadius: 10, background: `${color}18`, border: `1px solid ${color}33`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Icon size={18} color={color} />
                      </div>
                      <div>
                        <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 2, fontFamily: "'Syne', sans-serif", fontWeight: 600, letterSpacing: "0.05em" }}>{label}</p>
                        <p style={{ fontSize: 14, color: "var(--text)", fontWeight: 500 }}>{value}</p>
                      </div>
                    </motion.div>
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Socials */}
            <motion.div {...fadeUp(0.2)} style={{ marginBottom: 24 }}>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, marginBottom: 14, color: "var(--text-muted)" }}>Find me on</h3>
              <div style={{ display: "flex", gap: 12 }}>
                {socials.map(({ icon: Icon, href, label }) => (
                  <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -4 }}
                    style={{ width: 46, height: 46, borderRadius: 12, border: "1px solid var(--border)", background: "var(--bg-card)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", textDecoration: "none" }}
                    title={label}
                  >
                    <Icon size={19} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Availability */}
            <motion.div {...fadeUp(0.3)} className="card" style={{ padding: 20, background: "linear-gradient(135deg, rgba(108,99,255,0.1), rgba(67,233,123,0.05))" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#43e97b", display: "inline-block", boxShadow: "0 0 8px #43e97b" }} />
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: "#43e97b", fontSize: 13 }}>Available for Work</span>
              </div>
              <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6 }}>
                Open to freelance projects, full-time positions, and exciting collaborations. Let&apos;s build something great!
              </p>
            </motion.div>
          </div>

        </div>
      </div>

      <style jsx global>{`
        .contact-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 20px;
          position: relative;
          z-index: 1;
        }
        .contact-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(28px, 5vw, 56px);
          font-weight: 800;
          margin-bottom: 16px;
          line-height: 1.1;
        }
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr;
          max-width: 424px;
          margin: 0 auto;
          gap: 32px;
          align-items: start;
        }

        @media (max-width: 767px) {
          .contact-container { padding: 0 16px; }
          .contact-grid { grid-template-columns: 1fr; gap: 24px; }
        }
      `}</style>
    </div>
  );
}
