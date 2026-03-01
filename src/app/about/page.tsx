import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bike, Shield, Zap, Briefcase, Users, Search, GraduationCap, MapPin, TrendingUp, Globe } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";

export const metadata: Metadata = {
    title: "About Our Mission & Women's Workforce | Even Academy",
    description:
        "India's leading women's workforce program. We combine mobility, future skills, and industry partnerships to create real career pathways. 2,500+ women trained.",
    alternates: {
        canonical: "/about",
    }
};

const INK = "#0D0F1C";
const AMBER = "#F5A623";
const WHITE = "#ffffff";
const SLATE = "#6B7280";
const SURF = "#F4F4F0";
const WARM = "#F9F7F4";
const OVERLAY = "#1C1F2E";
const sora = "Sora, 'Helvetica Neue', Arial, sans-serif";
const dm = "'DM Sans', 'Helvetica Neue', Arial, sans-serif";

/* ── DATA ────────────────────────────────────────────────── */
const approach = [
    {
        icon: <Bike size={26} strokeWidth={1.5} />,
        title: "Mobility Access",
        text: "Women Mobility Centers teach riding, navigation, and road confidence. If you can't move freely, you can't work freely.",
    },
    {
        icon: <Zap size={26} strokeWidth={1.5} />,
        title: "Future-Ready Skills",
        text: "Training in sectors with demand: EV, green energy, platform economy, AI-assisted work. We follow jobs, not trends.",
    },
    {
        icon: <Shield size={26} strokeWidth={1.5} />,
        title: "Safety & Confidence",
        text: "Workplace harassment prevention, self-defense basics, rights awareness. Skills mean nothing if women don't feel safe using them.",
    },
    {
        icon: <Briefcase size={26} strokeWidth={1.5} />,
        title: "Workplace Readiness",
        text: "Professional communication, punctuality, conflict resolution, understanding workplace hierarchies.",
    },
    {
        icon: <Users size={26} strokeWidth={1.5} />,
        title: "Employer Partnerships",
        text: "Our curriculum is co-designed with hiring companies. Training ends with interviews, not certificates.",
    },
];

const steps = [
    {
        num: "01",
        icon: <Search size={20} strokeWidth={1.5} />,
        title: "Assess",
        desc: "Map regional labor demand, identify women-accessible roles, design training accordingly.",
    },
    {
        num: "02",
        icon: <GraduationCap size={20} strokeWidth={1.5} />,
        title: "Train",
        desc: "6–12 week programs combining technical skills, safety modules, and workplace simulation.",
    },
    {
        num: "03",
        icon: <MapPin size={20} strokeWidth={1.5} />,
        title: "Place",
        desc: "Direct partnerships with employers. We guarantee interviews, not just referrals.",
    },
    {
        num: "04",
        icon: <TrendingUp size={20} strokeWidth={1.5} />,
        title: "Track",
        desc: "Six-month post-placement support. We measure retention, income growth, job satisfaction.",
    },
    {
        num: "05",
        icon: <Globe size={20} strokeWidth={1.5} />,
        title: "Scale",
        desc: "Document what works, refine what doesn't, replicate across geographies.",
    },
];

/* ── PAGE ────────────────────────────────────────────────── */
export default function AboutPage() {
    return (
        <>
            {/* ══════════════════════════════════════════════════
          SECTION 1 — WHO WE ARE
      ══════════════════════════════════════════════════ */}
            <section style={{ background: WARM, paddingTop: "112px", paddingBottom: "96px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(245,166,35,0.07) 0%, transparent 65%)", pointerEvents: "none" }} />

                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <span className="eyebrow">WHO WE ARE</span>
                        <h1 style={{ fontFamily: sora, fontWeight: 800, fontSize: "clamp(36px, 5vw, 58px)", color: INK, letterSpacing: "-2px", lineHeight: 1.05, marginBottom: "28px", maxWidth: "760px" }}>
                            About Even Academy
                        </h1>
                        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "720px" }}>
                            <p style={{ fontFamily: dm, fontSize: "17px", color: INK, lineHeight: 1.8, fontWeight: 500 }}>
                                Even Academy was built on a simple premise:{" "}
                                <span style={{ color: AMBER, fontWeight: 700 }}>women can&apos;t take jobs they can&apos;t reach.</span>
                            </p>
                            <p style={{ fontFamily: dm, fontSize: "16px", color: SLATE, lineHeight: 1.85 }}>
                                We started by teaching women to ride. Then we realized mobility was just the first barrier. So we added technical training — EV assembly, warehouse operations, digital tools. Then workplace readiness — safety, communication, navigating male-dominated spaces.
                            </p>
                            <p style={{ fontFamily: dm, fontSize: "16px", color: SLATE, lineHeight: 1.85 }}>
                                Today, we run India&apos;s most comprehensive women&apos;s workforce development program, combining mobility access, future skills, and institutional partnerships to create real pathways into real jobs.
                            </p>
                            <p style={{ fontFamily: dm, fontSize: "17px", fontWeight: 700, color: INK, lineHeight: 1.6 }}>
                                We don&apos;t just train. We place. We track.{" "}
                                <span style={{ color: AMBER }}>We prove what works.</span>
                            </p>
                        </div>
                        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginTop: "36px" }}>
                            <Link href="/programs" className="btn-primary">Our Programs <ArrowRight size={15} /></Link>
                            <Link href="/impact" className="btn-ghost-amber">See Our Impact</Link>
                        </div>
                    </AnimateIn>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════
          SECTION 2 — OUR VISION
      ══════════════════════════════════════════════════ */}
            <section style={{ background: INK, padding: "96px 0", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", fontSize: "320px", fontFamily: sora, fontWeight: 900, color: "rgba(245,166,35,0.04)", lineHeight: 1, pointerEvents: "none", userSelect: "none" }}>&ldquo;</div>
                <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 48px", textAlign: "center", position: "relative" }}>
                    <AnimateIn>
                        <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>OUR VISION</span>
                        <h2 style={{ fontFamily: sora, fontWeight: 800, fontSize: "clamp(26px, 4vw, 52px)", color: WHITE, letterSpacing: "-1.5px", lineHeight: 1.2, marginBottom: "32px" }}>
                            Our Vision
                        </h2>
                        <div style={{ borderLeft: `4px solid ${AMBER}`, paddingLeft: "32px", textAlign: "left", maxWidth: "760px", margin: "0 auto" }}>
                            <p style={{ fontFamily: sora, fontWeight: 600, fontSize: "clamp(20px, 2.8vw, 30px)", color: WHITE, lineHeight: 1.5, fontStyle: "italic" }}>
                                &ldquo;A workforce where women&apos;s participation isn&apos;t aspirational &mdash; it&apos;s operational.&rdquo;
                            </p>
                        </div>
                    </AnimateIn>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════
          SECTION 3 — OUR APPROACH (5 Cards)
      ══════════════════════════════════════════════════ */}
            <section style={{ background: SURF, padding: "96px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "60px" }}>
                            <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>OUR APPROACH</span>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px", lineHeight: 1.2 }}>
                                Our Approach
                            </h2>
                        </div>
                    </AnimateIn>

                    {/* First row — 3 cards */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginBottom: "20px" }}>
                        {approach.slice(0, 3).map((card, i) => (
                            <AnimateIn key={i} delay={i * 80}>
                                <div className="card-program" style={{ display: "flex", flexDirection: "column", gap: "16px", height: "100%" }}>
                                    <div style={{ width: "52px", height: "52px", borderRadius: "12px", background: "rgba(245,166,35,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: AMBER, flexShrink: 0 }}>
                                        {card.icon}
                                    </div>
                                    <h3 style={{ fontFamily: sora, fontWeight: 700, fontSize: "20px", color: INK, marginBottom: "8px" }}>{card.title}</h3>
                                    <p style={{ fontFamily: dm, fontSize: "15px", color: SLATE, lineHeight: 1.8, flex: 1 }}>{card.text}</p>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>

                    {/* Second row — 2 cards centered */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px", maxWidth: "856px", margin: "0 auto" }}>
                        {approach.slice(3).map((card, i) => (
                            <AnimateIn key={i} delay={(i + 3) * 80}>
                                <div className="card-program" style={{ display: "flex", flexDirection: "column", gap: "16px", height: "100%" }}>
                                    <div style={{ width: "52px", height: "52px", borderRadius: "12px", background: "rgba(245,166,35,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: AMBER, flexShrink: 0 }}>
                                        {card.icon}
                                    </div>
                                    <h3 style={{ fontFamily: sora, fontWeight: 700, fontSize: "20px", color: INK, marginBottom: "8px" }}>{card.title}</h3>
                                    <p style={{ fontFamily: dm, fontSize: "15px", color: SLATE, lineHeight: 1.8, flex: 1 }}>{card.text}</p>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════
          SECTION 4 — HOW WE WORK (5-step cards, no duplication)
      ══════════════════════════════════════════════════ */}
            <section style={{ background: INK, padding: "96px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "64px" }}>
                            <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>OUR MODEL</span>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: WHITE, letterSpacing: "-1px" }}>
                                How We Work
                            </h2>
                        </div>
                    </AnimateIn>

                    {/* 5 equal-height step cards in a single row */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "12px" }}>
                        {steps.map((step, i) => (
                            <AnimateIn key={i} delay={i * 80}>
                                <div style={{
                                    background: i === 0 ? "rgba(245,166,35,0.1)" : OVERLAY,
                                    border: `1px solid ${i === 0 ? "rgba(245,166,35,0.45)" : "rgba(255,255,255,0.06)"}`,
                                    borderRadius: "16px",
                                    padding: "28px 20px",
                                    display: "flex",
                                    flexDirection: "column",
                                    minHeight: "240px",
                                    position: "relative",
                                }}>
                                    {/* Icon + step number */}
                                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "18px" }}>
                                        <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(245,166,35,0.15)", display: "flex", alignItems: "center", justifyContent: "center", color: AMBER }}>
                                            {step.icon}
                                        </div>
                                        <span style={{ fontFamily: sora, fontWeight: 900, fontSize: "28px", color: AMBER, lineHeight: 1, opacity: 0.55 }}>{step.num}</span>
                                    </div>

                                    {/* Title */}
                                    <h3 style={{ fontFamily: sora, fontWeight: 700, fontSize: "16px", color: i === 0 ? AMBER : WHITE, marginBottom: "10px", lineHeight: 1.3 }}>
                                        {step.title}
                                    </h3>

                                    {/* Description */}
                                    <p style={{ fontFamily: dm, fontSize: "13px", color: "rgba(255,255,255,0.5)", lineHeight: 1.75, flex: 1 }}>
                                        {step.desc}
                                    </p>

                                    {/* Amber right-arrow connector between cards */}
                                    {i < steps.length - 1 && (
                                        <div style={{ position: "absolute", top: "50%", right: "-14px", transform: "translateY(-50%)", zIndex: 2, width: "16px", height: "16px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                                <path d="M1 5h8M6 2l3 3-3 3" stroke="#F5A623" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                            </AnimateIn>
                        ))}
                    </div>

                    <div style={{ textAlign: "center", marginTop: "56px" }}>
                        <Link href="/impact" className="btn-primary">
                            See Our Impact <ArrowRight size={15} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════════════ */}
            <section style={{ background: AMBER, padding: "72px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
                    <div>
                        <h2 style={{ fontFamily: sora, fontWeight: 800, fontSize: "clamp(24px, 3vw, 38px)", color: INK, letterSpacing: "-1px", marginBottom: "8px" }}>
                            Ready to build with us?
                        </h2>
                        <p style={{ fontFamily: dm, fontSize: "17px", color: "rgba(13,15,28,0.65)", lineHeight: 1.6 }}>
                            Whether you&apos;re an employer, funder, or partner — let&apos;s talk.
                        </p>
                    </div>
                    <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                        <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: INK, color: WHITE, fontFamily: dm, fontWeight: 700, fontSize: "15px", padding: "14px 28px", borderRadius: "8px", textDecoration: "none", whiteSpace: "nowrap" }}>
                            Work With Us <ArrowRight size={15} />
                        </Link>
                        <Link href="/programs" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "transparent", border: "2px solid rgba(13,15,28,0.3)", color: INK, fontFamily: dm, fontWeight: 700, fontSize: "15px", padding: "14px 28px", borderRadius: "8px", textDecoration: "none", whiteSpace: "nowrap" }}>
                            Our Programs
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
