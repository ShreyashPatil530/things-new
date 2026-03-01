"use client";
import React, { useState, FormEvent } from "react";
import Link from "next/link";
import {
    ArrowRight, Mail, Clock, Linkedin, Twitter, Instagram,
    MapPin, Download, Newspaper,
} from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";

const INK = "#0D0F1C";
const AMBER = "#F5A623";
const WHITE = "#ffffff";
const SLATE = "#6B7280";
const SURF = "#F4F4F0";
const OVERLAY = "#1C1F2E";
const MIST = "#D1D5DB";
const sora = "Sora, 'Helvetica Neue', Arial, sans-serif";
const dm = "'DM Sans', 'Helvetica Neue', Arial, sans-serif";

const interestOptions = [
    "Hiring our graduates",
    "Partnering on a program",
    "Commissioning research/advisory",
    "Funding opportunities",
    "General inquiry",
];

export default function ContactClient() {
    const [form, setForm] = useState({
        name: "", email: "", org: "", interest: "", message: "",
        // honeypot — must stay empty
        _hp: "",
    });
    const [errors, setErrors] = useState<{ [k: string]: string }>({});
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const validate = () => {
        const e: { [k: string]: string } = {};
        if (!form.name.trim()) e.name = "Please enter your name.";
        if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Please enter a valid email address.";
        if (!form.interest) e.interest = "Please select an area of interest.";
        if (!form.message.trim()) e.message = "Please include a message.";
        return e;
    };

    const handleSubmit = async (ev: FormEvent) => {
        ev.preventDefault();
        // Honeypot — if filled, it's a bot; silently succeed
        if (form._hp) { setSubmitted(true); return; }
        const e = validate();
        if (Object.keys(e).length > 0) { setErrors(e); return; }
        setErrors({});
        setLoading(true);
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            if (res.ok) {
                setSubmitted(true);
            } else {
                setErrors({ submit: "Something went wrong. Please try again or email us at info@evenacademy.in" });
            }
        } catch {
            setErrors({ submit: "Something went wrong. Please try again or email us at info@evenacademy.in" });
        } finally {
            setLoading(false);
        }
    };

    const field = (hasErr: boolean): React.CSSProperties => ({
        height: "52px", width: "100%", background: WHITE,
        border: `1.5px solid ${hasErr ? "#EF4444" : MIST}`,
        borderRadius: "10px", padding: "0 16px",
        fontFamily: dm, fontSize: "15px", color: INK,
        boxSizing: "border-box", outline: "none",
        transition: "border-color 0.15s, box-shadow 0.15s",
    });

    const focusOn = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        e.currentTarget.style.borderColor = AMBER;
        e.currentTarget.style.boxShadow = "0 0 0 3px rgba(245,166,35,0.14)";
    };
    const focusOff = (hasErr: boolean) => (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        e.currentTarget.style.borderColor = hasErr ? "#EF4444" : MIST;
        e.currentTarget.style.boxShadow = "none";
    };

    return (
        <>
            {/* ══════════════════════════════════════════════════
                SECTION 1 — HERO
            ══════════════════════════════════════════════════ */}
            <section style={{ background: INK, paddingTop: "140px", paddingBottom: "80px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, right: 0, width: "700px", height: "700px", borderRadius: "50%", background: "radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 65%)", pointerEvents: "none" }} />
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px", position: "relative", zIndex: 1 }}>
                    <AnimateIn>
                        <span className="eyebrow">CONTACT</span>
                        <h1 style={{ fontFamily: sora, fontWeight: 800, fontSize: "clamp(36px, 5vw, 64px)", color: WHITE, lineHeight: 1.06, letterSpacing: "-2px", marginBottom: "20px", maxWidth: "700px" }}>
                            Let&apos;s Work{" "}
                            <span style={{ color: AMBER }}>Together</span>
                        </h1>
                        <p style={{ fontFamily: dm, fontSize: "18px", color: "rgba(255,255,255,0.62)", lineHeight: 1.75, maxWidth: "520px" }}>
                            Whether you&apos;re hiring, funding, or exploring partnerships — we&apos;d like to hear from you.
                        </p>
                    </AnimateIn>

                    {/* Intent quick-select strip */}
                    <AnimateIn delay={100}>
                        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "40px" }}>
                            {interestOptions.map((opt) => (
                                <button key={opt} type="button"
                                    onClick={() => setForm(f => ({ ...f, interest: opt }))}
                                    style={{
                                        fontFamily: dm, fontWeight: 600, fontSize: "13px",
                                        padding: "9px 18px", borderRadius: "100px",
                                        border: `1.5px solid ${form.interest === opt ? AMBER : "rgba(255,255,255,0.2)"}`,
                                        background: form.interest === opt ? "rgba(245,166,35,0.14)" : "transparent",
                                        color: form.interest === opt ? AMBER : "rgba(255,255,255,0.65)",
                                        cursor: "pointer", transition: "all 0.2s",
                                    }}
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </AnimateIn>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════
                SECTION 2 — FORM + SIDEBAR
            ══════════════════════════════════════════════════ */}
            <section style={{ background: SURF, padding: "72px 0 96px" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "60fr 40fr", gap: "56px", alignItems: "start" }}>

                        {/* ── FORM ── */}
                        <AnimateIn>
                            <div style={{ background: WHITE, borderRadius: "20px", padding: "48px", boxShadow: "0 1px 4px rgba(0,0,0,0.05), 0 12px 48px rgba(0,0,0,0.08)", border: `1px solid ${MIST}` }}>
                                {submitted ? (
                                    <div style={{ textAlign: "center", padding: "48px 0" }}>
                                        <div style={{ width: "72px", height: "72px", borderRadius: "50%", background: "rgba(34,197,94,0.1)", border: "2px solid #22c55e", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
                                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><path d="m5 12 5 5L20 7" /></svg>
                                        </div>
                                        <h3 style={{ fontFamily: sora, fontWeight: 700, fontSize: "26px", color: INK, marginBottom: "12px" }}>Message Sent!</h3>
                                        <p style={{ fontFamily: dm, fontSize: "16px", color: SLATE, lineHeight: 1.7 }}>
                                            Thank you! We&apos;ll respond within <strong style={{ color: INK }}>48 hours</strong>.
                                        </p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} noValidate>
                                        <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "22px", color: INK, marginBottom: "32px" }}>Send Us a Message</h2>

                                        {/* Honeypot — visually hidden, bots fill it */}
                                        <div style={{ position: "absolute", left: "-9999px", opacity: 0, pointerEvents: "none" }} aria-hidden="true">
                                            <input tabIndex={-1} autoComplete="off" type="text"
                                                value={form._hp}
                                                onChange={e => setForm(f => ({ ...f, _hp: e.target.value }))} />
                                        </div>

                                        {/* Row 1: Name + Email */}
                                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
                                            <div>
                                                <label htmlFor="cf-name" className="form-label">Name <span style={{ color: "#EF4444" }}>*</span></label>
                                                <input id="cf-name" type="text" placeholder="Your name" value={form.name}
                                                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                                    style={field(!!errors.name)}
                                                    onFocus={focusOn} onBlur={focusOff(!!errors.name)} />
                                                {errors.name && <p className="form-error">{errors.name}</p>}
                                            </div>
                                            <div>
                                                <label htmlFor="cf-email" className="form-label">Email <span style={{ color: "#EF4444" }}>*</span></label>
                                                <input id="cf-email" type="email" placeholder="you@org.com" value={form.email}
                                                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                                                    style={field(!!errors.email)}
                                                    onFocus={focusOn} onBlur={focusOff(!!errors.email)} />
                                                {errors.email && <p className="form-error">{errors.email}</p>}
                                            </div>
                                        </div>

                                        {/* Row 2: Organization */}
                                        <div style={{ marginBottom: "20px" }}>
                                            <label htmlFor="cf-org" className="form-label">Organization <span style={{ color: SLATE, fontWeight: 400 }}>(optional)</span></label>
                                            <input id="cf-org" type="text" placeholder="Your organization" value={form.org}
                                                onChange={e => setForm(f => ({ ...f, org: e.target.value }))}
                                                style={field(false)}
                                                onFocus={focusOn} onBlur={focusOff(false)} />
                                        </div>

                                        {/* Row 3: Interest dropdown */}
                                        <div style={{ marginBottom: "20px" }}>
                                            <label htmlFor="cf-interest" className="form-label">I&apos;m interested in <span style={{ color: "#EF4444" }}>*</span></label>
                                            <select id="cf-interest" value={form.interest}
                                                onChange={e => setForm(f => ({ ...f, interest: e.target.value }))}
                                                style={{
                                                    ...field(!!errors.interest),
                                                    appearance: "none",
                                                    backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236B7280' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                                                    backgroundRepeat: "no-repeat",
                                                    backgroundPosition: "right 16px center",
                                                    paddingRight: "44px",
                                                    cursor: "pointer",
                                                }}
                                                onFocus={focusOn} onBlur={focusOff(!!errors.interest)}
                                            >
                                                <option value="">Select an option…</option>
                                                {interestOptions.map(o => <option key={o} value={o}>{o}</option>)}
                                            </select>
                                            {errors.interest && <p className="form-error">{errors.interest}</p>}
                                        </div>

                                        {/* Row 4: Message */}
                                        <div style={{ marginBottom: "28px" }}>
                                            <label htmlFor="cf-message" className="form-label">Message <span style={{ color: "#EF4444" }}>*</span></label>
                                            <textarea id="cf-message" rows={5}
                                                placeholder="Tell us about yourself or your organization, and how we can work together."
                                                value={form.message}
                                                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                                                style={{ ...field(!!errors.message), height: "auto", minHeight: "140px", padding: "14px 16px", resize: "vertical" }}
                                                onFocus={focusOn} onBlur={focusOff(!!errors.message)} />
                                            {errors.message && <p className="form-error">{errors.message}</p>}
                                        </div>

                                        {errors.submit && (
                                            <p style={{ fontFamily: dm, fontSize: "14px", color: "#EF4444", marginBottom: "16px", lineHeight: 1.5 }}>{errors.submit}</p>
                                        )}

                                        <button type="submit" disabled={loading} className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                                            {loading
                                                ? <span className="spinner" />
                                                : <>Send Message <ArrowRight size={16} /></>}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </AnimateIn>

                        {/* ── RIGHT SIDEBAR ── */}
                        <AnimateIn delay={140} from="right">
                            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

                                {/* Response time */}
                                <div style={{ background: WHITE, borderRadius: "14px", padding: "26px 28px", border: `1px solid ${MIST}` }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                                        <Clock size={18} style={{ color: AMBER }} />
                                        <h3 style={{ fontFamily: sora, fontWeight: 600, fontSize: "16px", color: INK }}>Response Time</h3>
                                    </div>
                                    <p style={{ fontFamily: dm, fontSize: "14px", color: SLATE, lineHeight: 1.7 }}>
                                        We typically respond within <strong style={{ color: INK }}>48 hours</strong>. For urgent matters, email us directly.
                                    </p>
                                </div>

                                {/* Section 3 — Other Ways to Reach Us */}
                                <div style={{ background: WHITE, borderRadius: "14px", padding: "26px 28px", border: `1px solid ${MIST}` }}>
                                    <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "16px", color: INK, marginBottom: "18px" }}>
                                        Other Ways to Reach Us
                                    </h2>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                                        {/* Email */}
                                        <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                                            <div style={{ width: "38px", height: "38px", borderRadius: "10px", background: "rgba(245,166,35,0.10)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                                <Mail size={16} style={{ color: AMBER }} />
                                            </div>
                                            <div>
                                                <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "11px", color: SLATE, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "3px" }}>Email</p>
                                                <a href="mailto:info@evenacademy.in"
                                                    style={{ fontFamily: dm, fontSize: "14px", color: INK, textDecoration: "none" }}
                                                    onMouseEnter={e => (e.currentTarget.style.color = AMBER)}
                                                    onMouseLeave={e => (e.currentTarget.style.color = INK)}>
                                                    info@evenacademy.in
                                                </a>
                                            </div>
                                        </div>
                                        {/* Address */}
                                        <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                                            <div style={{ width: "38px", height: "38px", borderRadius: "10px", background: "rgba(245,166,35,0.10)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                                <MapPin size={16} style={{ color: AMBER }} />
                                            </div>
                                            <div>
                                                <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "11px", color: SLATE, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "3px" }}>Address</p>
                                                <p style={{ fontFamily: dm, fontSize: "14px", color: INK, lineHeight: 1.55 }}>
                                                    New Delhi, India<br />
                                                    <span style={{ color: SLATE, fontSize: "13px" }}>(Full address to be confirmed)</span>
                                                </p>
                                            </div>
                                        </div>
                                        {/* Social */}
                                        <div style={{ paddingTop: "4px", borderTop: `1px solid ${MIST}` }}>
                                            <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "11px", color: SLATE, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "12px", marginTop: "12px" }}>Follow Us</p>
                                            <div style={{ display: "flex", gap: "10px" }}>
                                                {[
                                                    { icon: <Linkedin size={16} />, label: "LinkedIn", href: "#" },
                                                    { icon: <Twitter size={16} />, label: "Twitter", href: "#" },
                                                    { icon: <Instagram size={16} />, label: "Instagram", href: "#" },
                                                ].map(s => (
                                                    <a key={s.label} href={s.href} aria-label={s.label}
                                                        style={{ width: "40px", height: "40px", borderRadius: "10px", background: SURF, border: `1px solid ${MIST}`, display: "flex", alignItems: "center", justifyContent: "center", color: SLATE, textDecoration: "none", transition: "all 0.2s" }}
                                                        onMouseEnter={e => { e.currentTarget.style.background = "rgba(245,166,35,0.12)"; e.currentTarget.style.borderColor = "rgba(245,166,35,0.4)"; e.currentTarget.style.color = AMBER; }}
                                                        onMouseLeave={e => { e.currentTarget.style.background = SURF; e.currentTarget.style.borderColor = MIST; e.currentTarget.style.color = SLATE; }}>
                                                        {s.icon}
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Section 4 — Press & Media */}
                                <div style={{ background: OVERLAY, borderRadius: "14px", padding: "26px 28px", border: "1px solid rgba(255,255,255,0.07)" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                                        <Newspaper size={18} style={{ color: AMBER }} />
                                        <h3 style={{ fontFamily: sora, fontWeight: 700, fontSize: "15px", color: WHITE }}>For Press &amp; Media</h3>
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                        <div>
                                            <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "11px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>Press Contact</p>
                                            <a href="mailto:press@evenacademy.in"
                                                style={{ fontFamily: dm, fontSize: "14px", color: AMBER, textDecoration: "none" }}>
                                                press@evenacademy.in
                                            </a>
                                        </div>
                                        <a href="#"
                                            style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontFamily: dm, fontWeight: 600, fontSize: "13px", color: "rgba(255,255,255,0.75)", textDecoration: "none", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "8px", padding: "9px 16px", marginTop: "4px", transition: "all 0.2s" }}
                                            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(245,166,35,0.5)"; e.currentTarget.style.color = AMBER; }}
                                            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = "rgba(255,255,255,0.75)"; }}>
                                            <Download size={14} /> Download Media Kit
                                        </a>
                                    </div>
                                </div>

                                {/* Quick links */}
                                <div style={{ background: WHITE, borderRadius: "14px", padding: "22px 28px", border: `1px solid ${MIST}` }}>
                                    <h3 style={{ fontFamily: sora, fontWeight: 600, fontSize: "14px", color: INK, marginBottom: "14px" }}>Quick Links</h3>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                                        {[
                                            { label: "View our programs", href: "/programs" },
                                            { label: "Read our research", href: "/advisory#research" },
                                            { label: "See our impact", href: "/impact" },
                                        ].map(l => (
                                            <Link key={l.href} href={l.href}
                                                style={{ fontFamily: dm, fontSize: "14px", color: SLATE, textDecoration: "none", display: "flex", alignItems: "center", gap: "6px", transition: "color 0.2s" }}
                                                onMouseEnter={e => (e.currentTarget.style.color = AMBER)}
                                                onMouseLeave={e => (e.currentTarget.style.color = SLATE)}>
                                                <ArrowRight size={13} /> {l.label}
                                            </Link>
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
