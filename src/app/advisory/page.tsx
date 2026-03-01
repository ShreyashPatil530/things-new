import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight, Download, Search, Clipboard, BookOpen,
    PenLine, TrendingUp, ExternalLink, FileText, Users2
} from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";
import CTABanner from "@/components/layout/CTABanner";

export const metadata: Metadata = {
    title: "Gender Lens Workforce Advisory & Consulting | Even Academy",
    description:
        "Evidence-based consulting backed by 2,500+ training hours. We audit hiring practices, mobility Diagnostics, and co-design gender-inclusive workforce programs.",
    alternates: {
        canonical: "/advisory",
    }
};

const INK = "#0D0F1C";
const AMBER = "#F5A623";
const WHITE = "#ffffff";
const SLATE = "#6B7280";
const SURF = "#F4F4F0";
const WARM = "#F9F7F4";
const OVERLAY = "#1C1F2E";
const MIST = "#D1D5DB";
const sora = "Sora, 'Helvetica Neue', Arial, sans-serif";
const dm = "'DM Sans', 'Helvetica Neue', Arial, sans-serif";

const services = [
    {
        num: "01",
        icon: <Search size={22} strokeWidth={1.5} />,
        title: "Gender Lens Workforce Assessments",
        text: "We audit your hiring, retention, and workplace practices through a gender lens. Where are women succeeding? Where are they invisible?",
        deliverable: "40–60 page diagnostic with actionable recommendations",
    },
    {
        num: "02",
        icon: <TrendingUp size={22} strokeWidth={1.5} />,
        title: "Mobility Diagnostics",
        text: "How do your female employees actually get to work? What does commute cost them in time, money, and safety?",
        deliverable: "Mobility assessment + infrastructure recommendations",
    },
    {
        num: "03",
        icon: <Clipboard size={22} strokeWidth={1.5} />,
        title: "Training Needs Assessment",
        text: "Which roles could women fill with targeted training? What skills gaps exist?",
        deliverable: "Training roadmap aligned with your hiring pipeline",
    },
    {
        num: "04",
        icon: <PenLine size={22} strokeWidth={1.5} />,
        title: "Curriculum Co-Design",
        text: "We build custom training programs for your workforce needs. You define the job; we design the training — and deliver it.",
        deliverable: "Turnkey training program with placement guarantee",
    },
    {
        num: "05",
        icon: <Users2 size={22} strokeWidth={1.5} />,
        title: "Women-in-Workforce Strategy",
        text: "From recruitment to retention to advancement — we help you move from targets to outcomes.",
        deliverable: "18–24 month implementation roadmap",
    },
];

const researchTopics = [
    "Gendered barriers to mobility and workforce participation",
    "Women's experiences in male-dominated sectors (logistics, EV, tech)",
    "What makes training programs actually work",
    "Economic impact of women's workforce participation",
];

const publications = [
    {
        title: "Her Drive: Women's Inclusion in Bangladesh's EV Value Chain",
        org: "Asian Development Bank (ADB)",
        year: "2024",
        icon: <FileText size={20} strokeWidth={1.5} />,
    },
    {
        title: "Urban Women's Livelihoods: Surat & Bhubaneswar",
        org: "GIZ",
        year: "2024",
        icon: <FileText size={20} strokeWidth={1.5} />,
    },
    {
        title: "Making Logistics Inclusive: Lodha Case Study",
        org: "Even Academy",
        year: "2023",
        icon: <FileText size={20} strokeWidth={1.5} />,
    },
];

const recentWork = [
    {
        client: "Lodha Group",
        project: "Gender-inclusive logistics park design",
        letter: "L",
    },
    {
        client: "Don Bosco Mondo",
        project: "Women in EV training programs",
        letter: "D",
    },
    {
        client: "GIZ",
        project: "Urban livelihood mapping",
        letter: "G",
    },
];

export default function AdvisoryPage() {
    return (
        <>
            {/* ══════════════════════════════════════════════════
                SECTION 1 — HERO / OVERVIEW
            ══════════════════════════════════════════════════ */}
            <section style={{ background: INK, paddingTop: "140px", paddingBottom: "96px", position: "relative", overflow: "hidden" }}>
                {/* Ambient glow */}
                <div style={{ position: "absolute", top: 0, right: 0, width: "700px", height: "700px", borderRadius: "50%", background: "radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 65%)", pointerEvents: "none" }} />
                <div style={{ position: "absolute", bottom: "-100px", left: "10%", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(245,166,35,0.04) 0%, transparent 65%)", pointerEvents: "none" }} />

                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px", position: "relative", zIndex: 1 }}>
                    <AnimateIn>
                        <span className="eyebrow">ADVISORY SERVICES</span>
                        <h1 style={{ fontFamily: sora, fontWeight: 800, fontSize: "clamp(36px, 5vw, 64px)", color: WHITE, lineHeight: 1.06, letterSpacing: "-2px", marginBottom: "24px", maxWidth: "820px" }}>
                            We Help Organizations Build{" "}
                            <span style={{ color: AMBER }}>Gender-Inclusive Workforces</span>
                        </h1>
                        <p style={{ fontFamily: dm, fontSize: "19px", color: "rgba(255,255,255,0.62)", lineHeight: 1.75, maxWidth: "600px", marginBottom: "40px" }}>
                            Evidence-based consulting backed by field research and 2,500+ training hours.
                        </p>
                        <Link href="/contact" className="btn-primary">
                            Request a Consultation <ArrowRight size={16} />
                        </Link>
                    </AnimateIn>

                    {/* Credential strip */}
                    <AnimateIn delay={120}>
                        <div style={{ display: "flex", gap: "40px", flexWrap: "wrap", marginTop: "72px", paddingTop: "40px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                            {[
                                { value: "2,500+", label: "Training Hours in the Field" },
                                { value: "3+", label: "Published Research Reports" },
                                { value: "10+", label: "Institutional Engagements" },
                                { value: "72%", label: "Average Placement Rate" },
                            ].map((s) => (
                                <div key={s.label}>
                                    <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "30px", color: AMBER, lineHeight: 1 }}>{s.value}</div>
                                    <div style={{ fontFamily: dm, fontSize: "13px", color: "rgba(255,255,255,0.45)", marginTop: "5px", maxWidth: "160px", lineHeight: 1.4 }}>{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </AnimateIn>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════
                SECTION 2 — WHAT WE OFFER (5 Services)
            ══════════════════════════════════════════════════ */}
            <section style={{ background: WARM, padding: "96px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <div style={{ marginBottom: "64px" }}>
                            <span className="eyebrow">WHAT WE OFFER</span>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px", lineHeight: 1.15, marginBottom: "14px" }}>
                                Our Services
                            </h2>
                            <p style={{ fontFamily: dm, fontSize: "17px", color: SLATE, maxWidth: "540px", lineHeight: 1.75 }}>
                                Every engagement is evidence-based, co-designed with your team, and measured against real outcomes — not metrics.
                            </p>
                        </div>
                    </AnimateIn>

                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                        {services.map((svc, i) => (
                            <AnimateIn key={i} delay={i * 70}>
                                <div style={{
                                    background: WHITE,
                                    borderRadius: "16px",
                                    padding: "36px 40px",
                                    border: `1px solid ${MIST}`,
                                    display: "grid",
                                    gridTemplateColumns: "56px 1fr auto",
                                    gap: "28px",
                                    alignItems: "center",
                                    boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
                                    transition: "box-shadow 0.2s",
                                }}>
                                    {/* Icon */}
                                    <div style={{ width: "56px", height: "56px", borderRadius: "14px", background: `rgba(245,166,35,0.10)`, display: "flex", alignItems: "center", justifyContent: "center", color: AMBER, flexShrink: 0 }}>
                                        {svc.icon}
                                    </div>

                                    {/* Content */}
                                    <div>
                                        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                                            <span style={{ fontFamily: sora, fontWeight: 800, fontSize: "12px", color: AMBER, letterSpacing: "0.1em" }}>{svc.num}</span>
                                            <h3 style={{ fontFamily: sora, fontWeight: 700, fontSize: "19px", color: INK, lineHeight: 1.2 }}>{svc.title}</h3>
                                        </div>
                                        <p style={{ fontFamily: dm, fontSize: "15px", color: SLATE, lineHeight: 1.75, marginBottom: "12px", maxWidth: "680px" }}>{svc.text}</p>
                                        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: `rgba(245,166,35,0.08)`, borderRadius: "8px", padding: "7px 14px" }}>
                                            <BookOpen size={13} style={{ color: AMBER, flexShrink: 0 }} />
                                            <span style={{ fontFamily: dm, fontWeight: 600, fontSize: "13px", color: INK }}>
                                                Deliverable: <span style={{ fontWeight: 400, color: SLATE }}>{svc.deliverable}</span>
                                            </span>
                                        </div>
                                    </div>

                                    {/* Number watermark */}
                                    <div style={{ fontFamily: sora, fontWeight: 900, fontSize: "64px", color: "rgba(13,15,28,0.04)", lineHeight: 1, userSelect: "none", flexShrink: 0 }}>
                                        {svc.num}
                                    </div>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>

                    <AnimateIn delay={100}>
                        <div style={{ marginTop: "48px", textAlign: "center" }}>
                            <Link href="/contact" className="btn-primary">
                                Request a Consultation <ArrowRight size={16} />
                            </Link>
                        </div>
                    </AnimateIn>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════
                SECTION 3 — OUR RESEARCH
            ══════════════════════════════════════════════════ */}
            <section id="research" style={{ background: INK, padding: "96px 0", scrollMarginTop: "80px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: "50%", right: "-60px", transform: "translateY(-50%)", fontSize: "360px", fontFamily: sora, fontWeight: 900, color: "rgba(245,166,35,0.03)", lineHeight: 1, pointerEvents: "none", userSelect: "none" }}>R</div>

                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px", position: "relative", zIndex: 1 }}>
                    <AnimateIn>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }}>

                            {/* Left — what we study */}
                            <div>
                                <span className="eyebrow">OUR RESEARCH</span>
                                <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: WHITE, letterSpacing: "-1px", lineHeight: 1.15, marginBottom: "24px" }}>
                                    Our Research
                                </h2>
                                <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "13px", color: AMBER, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "20px" }}>
                                    What We Study
                                </p>
                                <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                                    {researchTopics.map((topic, i) => (
                                        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "14px", padding: "16px 0", borderBottom: i < researchTopics.length - 1 ? "1px solid rgba(255,255,255,0.07)" : "none" }}>
                                            <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: AMBER, flexShrink: 0, marginTop: "7px" }} />
                                            <p style={{ fontFamily: dm, fontSize: "16px", color: "rgba(255,255,255,0.72)", lineHeight: 1.65 }}>{topic}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right — publications */}
                            <div>
                                <p style={{ fontFamily: sora, fontWeight: 700, fontSize: "14px", color: WHITE, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "28px" }}>
                                    Publications
                                </p>
                                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                                    {publications.map((pub, i) => (
                                        <AnimateIn key={i} delay={i * 80}>
                                            <div style={{ background: OVERLAY, borderRadius: "14px", padding: "24px 28px", border: "1px solid rgba(255,255,255,0.07)" }}>
                                                <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                                                    <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(245,166,35,0.12)", display: "flex", alignItems: "center", justifyContent: "center", color: AMBER, flexShrink: 0 }}>
                                                        {pub.icon}
                                                    </div>
                                                    <div style={{ flex: 1 }}>
                                                        <p style={{ fontFamily: dm, fontWeight: 600, fontSize: "15px", color: WHITE, lineHeight: 1.45, marginBottom: "6px" }}>{pub.title}</p>
                                                        <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "16px" }}>
                                                            <span style={{ fontFamily: dm, fontSize: "12px", color: AMBER, fontWeight: 600 }}>{pub.org}</span>
                                                            <span style={{ width: "3px", height: "3px", borderRadius: "50%", background: "rgba(255,255,255,0.25)" }} />
                                                            <span style={{ fontFamily: dm, fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>{pub.year}</span>
                                                        </div>
                                                        <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: "7px", fontFamily: dm, fontWeight: 600, fontSize: "13px", color: AMBER, textDecoration: "none", border: `1px solid rgba(245,166,35,0.35)`, borderRadius: "8px", padding: "7px 14px", transition: "all 0.2s" }}>
                                                            <Download size={13} />
                                                            Download PDF
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </AnimateIn>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </AnimateIn>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════
                SECTION 4 — RECENT ENGAGEMENTS
            ══════════════════════════════════════════════════ */}
            <section style={{ background: SURF, padding: "96px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "64px" }}>
                            <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>RECENT WORK</span>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px", lineHeight: 1.15 }}>
                                Recent Engagements
                            </h2>
                        </div>
                    </AnimateIn>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "24px", marginBottom: "56px" }}>
                        {recentWork.map((work, i) => (
                            <AnimateIn key={i} delay={i * 80}>
                                <div style={{ background: WHITE, borderRadius: "20px", padding: "40px 36px", border: `1px solid ${MIST}`, height: "100%", boxSizing: "border-box", position: "relative", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
                                    {/* Watermark letter */}
                                    <div style={{ position: "absolute", bottom: "-16px", right: "20px", fontFamily: sora, fontWeight: 900, fontSize: "120px", color: "rgba(13,15,28,0.04)", lineHeight: 1, userSelect: "none" }}>
                                        {work.letter}
                                    </div>
                                    {/* Client badge */}
                                    <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "52px", height: "52px", borderRadius: "14px", background: INK, marginBottom: "20px" }}>
                                        <span style={{ fontFamily: sora, fontWeight: 800, fontSize: "20px", color: AMBER }}>{work.letter}</span>
                                    </div>
                                    <div style={{ fontFamily: dm, fontWeight: 700, fontSize: "11px", color: AMBER, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "8px" }}>Client</div>
                                    <h3 style={{ fontFamily: sora, fontWeight: 700, fontSize: "20px", color: INK, lineHeight: 1.2, marginBottom: "14px" }}>{work.client}</h3>
                                    <p style={{ fontFamily: dm, fontSize: "15px", color: SLATE, lineHeight: 1.65 }}>{work.project}</p>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>

                    <AnimateIn delay={80}>
                        <div style={{ textAlign: "center" }}>
                            <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: "10px", fontFamily: dm, fontWeight: 700, fontSize: "15px", color: INK, textDecoration: "none", border: `2px solid ${INK}`, borderRadius: "100px", padding: "14px 28px", transition: "all 0.2s" }}>
                                <ExternalLink size={16} />
                                Download Our Research
                            </a>
                        </div>
                    </AnimateIn>
                </div>
            </section>

            <CTABanner />
        </>
    );
}
