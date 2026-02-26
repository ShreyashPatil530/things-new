import type { Metadata } from "next";
import CTABanner from "@/components/layout/CTABanner";
import AnimateIn from "@/components/ui/AnimateIn";
import { Bike, Zap, Shield, Briefcase, Handshake } from "lucide-react";

export const metadata: Metadata = {
    title: "About Even Academy | Our Story & Approach",
    description:
        "Learn how Even Academy addresses mobility, skills, and workplace barriers to help women access India's fastest-growing jobs in EV, logistics, and tech sectors.",
};

const approachCards = [
    {
        icon: <Bike size={24} />,
        title: "Mobility Access",
        desc: "Women Mobility Centers teach riding, navigation, and road confidence. If you can't move freely, you can't work freely.",
    },
    {
        icon: <Zap size={24} />,
        title: "Future-Ready Skills",
        desc: "Training in sectors with demand: EV, green energy, platform economy, AI-assisted work. We follow jobs, not trends.",
    },
    {
        icon: <Shield size={24} />,
        title: "Safety & Confidence",
        desc: "Workplace harassment prevention, self-defense basics, rights awareness. Skills mean nothing if women don't feel safe using them.",
    },
    {
        icon: <Briefcase size={24} />,
        title: "Workplace Readiness",
        desc: "Professional communication, punctuality, conflict resolution, understanding workplace hierarchies.",
    },
    {
        icon: <Handshake size={24} />,
        title: "Employer Partnerships",
        desc: "Our curriculum is co-designed with hiring companies. Training ends with interviews, not certificates.",
    },
];

const steps = [
    {
        num: "01",
        title: "Assess",
        desc: "Map regional labor demand, identify women-accessible roles, design training accordingly.",
    },
    {
        num: "02",
        title: "Train",
        desc: "6-12 week programs combining technical skills, safety modules, and workplace simulation.",
    },
    {
        num: "03",
        title: "Place",
        desc: "Direct partnerships with employers. We guarantee interviews, not just referrals.",
    },
    {
        num: "04",
        title: "Track",
        desc: "Six-month post-placement support. We measure retention, income growth, job satisfaction.",
    },
    {
        num: "05",
        title: "Scale",
        desc: "Document what works, refine what doesn't, replicate across geographies.",
    },
];

export default function AboutPage() {
    return (
        <>
            {/* HERO — WHO WE ARE */}
            <section style={{ background: "var(--warm-white)", paddingTop: "152px", paddingBottom: "80px" }}>
                <div className="container" style={{ maxWidth: "800px" }}>
                    <AnimateIn>
                        <span className="eyebrow">WHO WE ARE</span>
                        <h1 style={{
                            fontFamily: "Sora, sans-serif",
                            fontWeight: 800,
                            fontSize: "clamp(44px, 5vw, 72px)",
                            color: "var(--ink)",
                            lineHeight: 1.05,
                            letterSpacing: "-2px",
                            marginBottom: "40px",
                        }}>
                            About Even Academy
                        </h1>
                    </AnimateIn>
                    <AnimateIn delay={100}>
                        <p style={{ fontSize: "18px", color: "var(--slate)", lineHeight: 1.75, marginBottom: "24px" }}>
                            Even Academy was built on a simple premise: women can&apos;t take jobs they can&apos;t reach.
                        </p>
                        <p style={{ fontSize: "18px", color: "var(--slate)", lineHeight: 1.75, marginBottom: "24px" }}>
                            We started by teaching women to ride. Then we realized mobility was just the first barrier. So we added technical training—EV assembly, warehouse operations, digital tools. Then workplace readiness—safety, communication, navigating male-dominated spaces.
                        </p>
                        <p style={{ fontSize: "18px", color: "var(--slate)", lineHeight: 1.75, marginBottom: "24px" }}>
                            Today, we run India&apos;s most comprehensive women&apos;s workforce development program, combining mobility access, future skills, and institutional partnerships to create real pathways into real jobs.
                        </p>
                        <p style={{ fontSize: "18px", color: "var(--ink)", lineHeight: 1.75, fontWeight: 700 }}>
                            We don&apos;t just train. We place. We track. We prove what works.
                        </p>
                    </AnimateIn>
                </div>
            </section>

            {/* VISION — DARK */}
            <section style={{ background: "var(--ink)", padding: "120px 0" }}>
                <div className="container" style={{ textAlign: "center" }}>
                    <AnimateIn>
                        <span className="eyebrow" style={{ textAlign: "center", display: "block" }}>OUR VISION</span>
                        <h2 style={{
                            fontFamily: "Sora, sans-serif",
                            fontWeight: 700,
                            fontSize: "clamp(28px, 4vw, 52px)",
                            color: "#ffffff",
                            lineHeight: 1.2,
                            maxWidth: "900px",
                            margin: "0 auto",
                            letterSpacing: "-1px",
                        }}>
                            A workforce where women&apos;s participation isn&apos;t aspirational—it&apos;s operational.
                        </h2>
                    </AnimateIn>
                </div>
            </section>

            {/* APPROACH — 5 CARDS */}
            <section className="section-py" style={{ background: "var(--warm-white)" }}>
                <div className="container">
                    <AnimateIn>
                        <div style={{ marginBottom: "64px" }}>
                            <span className="eyebrow">OUR APPROACH</span>
                            <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(32px, 4vw, 48px)", color: "var(--ink)", letterSpacing: "-1px" }}>
                                Our Approach
                            </h2>
                        </div>
                    </AnimateIn>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
                        {approachCards.slice(0, 3).map((c, i) => (
                            <AnimateIn key={i} delay={i * 100}>
                                <div className="card-program" style={{ height: "100%" }}>
                                    <div className="icon-circle">{c.icon}</div>
                                    <h4 style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "20px", color: "var(--ink)", marginBottom: "12px" }}>{c.title}</h4>
                                    <p style={{ color: "var(--slate)", lineHeight: 1.7 }}>{c.desc}</p>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px", marginTop: "24px", maxWidth: "66%", margin: "24px auto 0" }}>
                        {approachCards.slice(3).map((c, i) => (
                            <AnimateIn key={i} delay={(i + 3) * 100}>
                                <div className="card-program" style={{ height: "100%" }}>
                                    <div className="icon-circle">{c.icon}</div>
                                    <h4 style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "20px", color: "var(--ink)", marginBottom: "12px" }}>{c.title}</h4>
                                    <p style={{ color: "var(--slate)", lineHeight: 1.7 }}>{c.desc}</p>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5-STEP MODEL */}
            <section className="section-py" style={{ background: "var(--surface)" }}>
                <div className="container">
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "64px" }}>
                            <span className="eyebrow">OUR MODEL</span>
                            <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(32px, 4vw, 48px)", color: "var(--ink)", letterSpacing: "-1px" }}>
                                How We Work
                            </h2>
                        </div>
                    </AnimateIn>
                    <div style={{ display: "flex", gap: "0", position: "relative" }}>
                        {steps.map((step, i) => (
                            <AnimateIn key={i} delay={i * 100} style={{ flex: 1 }}>
                                <div style={{ textAlign: "center", padding: "0 16px", position: "relative" }}>
                                    {i < steps.length - 1 && (
                                        <div style={{ position: "absolute", top: "28px", left: "50%", right: "-50%", height: "2px", background: "rgba(245,166,35,0.3)" }} />
                                    )}
                                    <div style={{
                                        width: "56px", height: "56px",
                                        borderRadius: "50%",
                                        background: "var(--ink)",
                                        border: "2px solid var(--amber)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        margin: "0 auto 20px",
                                        position: "relative",
                                        zIndex: 1,
                                    }}>
                                        <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: "18px", color: "var(--amber)" }}>{i + 1}</span>
                                    </div>
                                    <h4 style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "18px", color: "var(--ink)", marginBottom: "12px" }}>{step.title}</h4>
                                    <p style={{ fontSize: "14px", color: "var(--slate)", lineHeight: 1.7 }}>{step.desc}</p>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            <CTABanner />
        </>
    );
}
