"use client";
import { Mail, Clock, Linkedin, Twitter, Instagram } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";
import { Suspense } from "react";
import ContactForm from "./ContactForm";

const INK = "#0D0F1C";
const AMBER = "#F5A623";
const SLATE = "#6B7280";
const MIST = "#D1D5DB";
const sora = "Sora, 'Helvetica Neue', Arial, sans-serif";
const dm = "'DM Sans', 'Helvetica Neue', Arial, sans-serif";

export default function ContactPage() {
    return (
        <>
            {/* ─── HERO ─── */}
            <section style={{ background: "#F9F7F4", paddingTop: "152px", paddingBottom: "80px" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <p style={{ fontFamily: dm, fontWeight: 600, fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: AMBER, marginBottom: "14px" }}>CONTACT US</p>
                        <h1 style={{
                            fontFamily: sora, fontWeight: 800,
                            fontSize: "clamp(40px, 5vw, 68px)", color: INK,
                            lineHeight: 1.05, letterSpacing: "-2px", marginBottom: "24px",
                        }}>
                            Let&apos;s Work Together
                        </h1>
                        <p style={{ fontFamily: dm, fontSize: "18px", color: SLATE, lineHeight: 1.75, maxWidth: "520px" }}>
                            Whether you&apos;re hiring, funding, or exploring partnerships — we&apos;d like to hear from you.
                        </p>
                    </AnimateIn>
                </div>
            </section>

            {/* ─── FORM + INFO ─── */}
            <section style={{ background: "#F4F4F0", padding: "80px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "64px", alignItems: "start" }}>

                        {/* Form */}
                        <AnimateIn>
                            <div>
                                <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "28px", color: INK, marginBottom: "8px" }}>Send Us a Message</h2>
                                <p style={{ fontFamily: dm, color: SLATE, marginBottom: "32px", fontSize: "15px" }}>We respond to all inquiries within 48 hours.</p>
                                <Suspense fallback={
                                    <div style={{ height: "400px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                        <div style={{
                                            width: "24px", height: "24px",
                                            border: `2px solid rgba(0,0,0,0.12)`,
                                            borderTopColor: AMBER,
                                            borderRadius: "50%",
                                            animation: "spin 0.7s linear infinite",
                                        }} />
                                    </div>
                                }>
                                    <ContactForm />
                                </Suspense>
                            </div>
                        </AnimateIn>

                        {/* Sidebar */}
                        <AnimateIn delay={150} from="right">
                            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

                                {/* Dark info card */}
                                <div style={{ background: INK, borderRadius: "14px", padding: "32px" }}>
                                    <h3 style={{ fontFamily: sora, fontWeight: 600, fontSize: "18px", color: "#ffffff", marginBottom: "24px" }}>Get In Touch</h3>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                                        {[
                                            { label: "General Inquiries", val: "info@evenacademy.in" },
                                            { label: "Press & Media", val: "press@evenacademy.in" },
                                        ].map((item, i) => (
                                            <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                                                <div style={{ color: AMBER, flexShrink: 0, marginTop: "2px" }}>
                                                    <Mail size={15} />
                                                </div>
                                                <div>
                                                    <p style={{ fontFamily: dm, fontSize: "10px", color: AMBER, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, marginBottom: "4px" }}>{item.label}</p>
                                                    <a
                                                        href={`mailto:${item.val}`}
                                                        onMouseEnter={e => (e.currentTarget.style.color = AMBER)}
                                                        onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.72)")}
                                                        style={{ fontFamily: dm, color: "rgba(255,255,255,0.72)", fontSize: "13px", textDecoration: "none", transition: "color 0.2s" }}
                                                    >
                                                        {item.val}
                                                    </a>
                                                </div>
                                            </div>
                                        ))}

                                        {/* Social icons */}
                                        <div>
                                            <p style={{ fontFamily: dm, fontSize: "10px", color: AMBER, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, marginBottom: "12px" }}>Follow Us</p>
                                            <div style={{ display: "flex", gap: "10px" }}>
                                                {[
                                                    { icon: <Linkedin size={17} />, label: "LinkedIn", href: "#" },
                                                    { icon: <Twitter size={17} />, label: "Twitter", href: "#" },
                                                    { icon: <Instagram size={17} />, label: "Instagram", href: "#" },
                                                ].map(s => (
                                                    <a
                                                        key={s.label}
                                                        href={s.href}
                                                        aria-label={`${s.label} profile`}
                                                        onMouseEnter={e => {
                                                            e.currentTarget.style.color = AMBER;
                                                            e.currentTarget.style.borderColor = AMBER;
                                                        }}
                                                        onMouseLeave={e => {
                                                            e.currentTarget.style.color = SLATE;
                                                            e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                                                        }}
                                                        style={{
                                                            color: SLATE,
                                                            display: "flex", alignItems: "center", justifyContent: "center",
                                                            width: "38px", height: "38px",
                                                            border: "1px solid rgba(255,255,255,0.12)",
                                                            borderRadius: "8px", transition: "all 0.2s",
                                                        }}
                                                    >
                                                        {s.icon}
                                                    </a>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Response time */}
                                        <div style={{ display: "flex", gap: "10px", alignItems: "flex-start", paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                                            <Clock size={15} style={{ color: AMBER, flexShrink: 0, marginTop: "2px" }} />
                                            <p style={{ fontFamily: dm, fontSize: "13px", color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>
                                                We typically respond within 48 hours, Monday–Friday.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Common inquiry tags */}
                                <div style={{ background: "#ffffff", borderRadius: "14px", padding: "24px", border: `1px solid ${MIST}` }}>
                                    <h4 style={{ fontFamily: dm, fontWeight: 700, fontSize: "13px", color: INK, marginBottom: "12px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Common Inquiries</h4>
                                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                                        {["Hiring partners", "Corporate training", "Funding", "Research", "Programs", "Media"].map((tag) => (
                                            <span key={tag} style={{
                                                background: "#F4F4F0", border: `1px solid ${MIST}`,
                                                borderRadius: "999px", padding: "6px 14px",
                                                fontFamily: dm, fontSize: "12px", color: SLATE,
                                            }}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </AnimateIn>
                    </div>
                </div>
            </section>
        </>
    );
}
