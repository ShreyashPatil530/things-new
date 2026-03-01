import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight,
    CheckCircle2,
    Briefcase,
    TrendingUp,
    Clock,
    Heart,
    Star,
    Quote,
} from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";
import CTABanner from "@/components/layout/CTABanner";

export const metadata: Metadata = {
    title: "Our Impact: Women's Workforce Outcomes | Even Academy",
    description:
        "We track real workforce outcomes: 2,500+ women trained, 72% placement rate, and 1,800+ job transitions. Transparent, longitudinal data from across India.",
    alternates: {
        canonical: "/impact",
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

const stats = [
    { value: "2,500+", label: "Women Trained Across 4 Verticals", highlight: true },
    { value: "1,800+", label: "Work Transitions", highlight: false },
    { value: "10+", label: "Cities Across India", highlight: false },
    { value: "72%", label: "Placement Rate Within 6 Months", highlight: true },
    { value: "40+", label: "Employer Partners", highlight: false },
    { value: "20%", label: "Higher Retention vs. Industry Average", highlight: false },
    { value: "6 Months", label: "Post-Placement Support", highlight: false },
    { value: "₹12K–18K", label: "Average Starting Monthly Salary", highlight: false },
];

const measures = [
    {
        icon: <CheckCircle2 size={22} strokeWidth={1.5} />,
        num: "01",
        title: "Training Completion",
        text: "Did she finish?",
        highlight: "85% completion rate",
    },
    {
        icon: <Briefcase size={22} strokeWidth={1.5} />,
        num: "02",
        title: "Job Placement",
        text: "Hired within 6 months?",
        highlight: "By whom? At what salary?",
    },
    {
        icon: <Clock size={22} strokeWidth={1.5} />,
        num: "03",
        title: "Retention",
        text: "Still working at 3, 6, 12 months?",
        highlight: "70%+ with Even graduates",
    },
    {
        icon: <TrendingUp size={22} strokeWidth={1.5} />,
        num: "04",
        title: "Income Growth",
        text: "Has household income increased?",
        highlight: "By how much?",
    },
    {
        icon: <Heart size={22} strokeWidth={1.5} />,
        num: "05",
        title: "Confidence & Mobility",
        text: "Self-reported changes in independence",
        highlight: "Tracked at 3 & 6 months",
    },
    {
        icon: <Star size={22} strokeWidth={1.5} />,
        num: "06",
        title: "Employer Feedback",
        text: "Do hiring partners want more graduates?",
        highlight: "Net Promoter tracked quarterly",
    },
];

const stories = [
    {
        name: "Vandana",
        role: "Mobility + Platform Economy Skills",
        weeks: "8 weeks",
        before: "Garment factory worker · ₹8,000/month · 2-hour commute",
        after: "Dark store associate at Zepto · ₹14,000/month · 20-minute commute",
        quote: "I was scared of traffic. Now I ride to work every day. My husband respects that I earn more than I used to.",
        color: "rgba(245,166,35,0.12)",
        accent: AMBER,
        initial: "V",
    },
    {
        name: "Tanishka",
        role: "EV & Green Energy",
        weeks: "10 weeks",
        before: "Unemployed · 12th pass",
        after: "Assembly line operator at Ola Electric",
        quote: "I never thought I could work with machines. Now I'm teaching my younger sister to think bigger.",
        color: "rgba(99,102,241,0.10)",
        accent: "#818CF8",
        initial: "T",
    },
    {
        name: "Priya",
        role: "AI & Digital Tech",
        weeks: "6 weeks",
        before: "Home-based tailoring · ₹6,000/month",
        after: "Remote customer support · ₹12,000/month",
        quote: "I work from home now, but it's real work with real pay. My in-laws respect me more.",
        color: "rgba(34,197,94,0.08)",
        accent: "#4ADE80",
        initial: "P",
    },
];

const testimonials = [
    {
        quote: "Even Academy doesn't just send us resumes. They send us job-ready candidates who stay.",
        name: "HR Head",
        org: "Zepto",
    },
    {
        quote: "Their training is the only one that actually prepares women for factory work — not just the technical part, but the reality of being the only woman on the floor.",
        name: "Operations Manager",
        org: "Ola Electric",
    },
    {
        quote: "We tried hiring women directly. 80% quit in 3 months. With Even graduates, retention is over 70%. That's the difference training makes.",
        name: "Logistics Partner",
        org: "Flipkart",
    },
];

export default function ImpactPage() {
    return (
        <>
            {/* ══════════════════════════════════════════════════
                SECTION 1 — HERO
            ══════════════════════════════════════════════════ */}
            <section style={{ background: INK, paddingTop: "140px", paddingBottom: "96px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, right: 0, width: "700px", height: "700px", borderRadius: "50%", background: "radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 65%)", pointerEvents: "none" }} />
                <div style={{ position: "absolute", bottom: 0, left: "20%", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(245,166,35,0.04) 0%, transparent 65%)", pointerEvents: "none" }} />

                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px", position: "relative", zIndex: 1 }}>
                    <AnimateIn>
                        <span className="eyebrow">OUR IMPACT</span>
                        <h1 style={{ fontFamily: sora, fontWeight: 800, fontSize: "clamp(36px, 5vw, 64px)", color: WHITE, lineHeight: 1.06, letterSpacing: "-2px", marginBottom: "24px", maxWidth: "780px" }}>
                            We Track What{" "}
                            <span style={{ color: AMBER }}>Matters.</span>
                        </h1>
                        <p style={{ fontFamily: dm, fontSize: "19px", color: "rgba(255,255,255,0.62)", lineHeight: 1.75, maxWidth: "580px" }}>
                            Not just training completion — real workforce outcomes. Every graduate tracked at 3, 6, and 12 months.
                        </p>
                    </AnimateIn>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════
                SECTION 2 — BY THE NUMBERS (8 stat cards)
            ══════════════════════════════════════════════════ */}
            <section style={{ background: WARM, padding: "96px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "64px" }}>
                            <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>BY THE NUMBERS</span>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px", lineHeight: 1.15 }}>
                                The Numbers That Count
                            </h2>
                        </div>
                    </AnimateIn>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
                        {stats.map((s, i) => (
                            <AnimateIn key={i} delay={i * 60}>
                                <div style={{
                                    background: s.highlight ? INK : WHITE,
                                    borderRadius: "18px",
                                    padding: "32px 24px",
                                    border: s.highlight ? `2px solid ${AMBER}` : `1px solid ${MIST}`,
                                    boxShadow: s.highlight ? `0 0 0 5px rgba(245,166,35,0.08), 0 8px 32px rgba(0,0,0,0.12)` : "0 1px 4px rgba(0,0,0,0.04)",
                                    height: "100%",
                                    boxSizing: "border-box" as const,
                                    display: "flex",
                                    flexDirection: "column" as const,
                                    gap: "10px",
                                }}>
                                    <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "clamp(26px, 3vw, 38px)", color: AMBER, lineHeight: 1 }}>
                                        {s.value}
                                    </div>
                                    <div style={{ fontFamily: dm, fontSize: "14px", color: s.highlight ? "rgba(255,255,255,0.6)" : SLATE, lineHeight: 1.5 }}>
                                        {s.label}
                                    </div>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════
                SECTION 3 — HOW WE MEASURE
            ══════════════════════════════════════════════════ */}
            <section style={{ background: INK, padding: "96px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "64px" }}>
                            <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>METHODOLOGY</span>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: WHITE, letterSpacing: "-1px", lineHeight: 1.15 }}>
                                How We Measure Impact
                            </h2>
                            <p style={{ fontFamily: dm, fontSize: "17px", color: "rgba(255,255,255,0.5)", marginTop: "14px", maxWidth: "520px", margin: "14px auto 0", lineHeight: 1.7 }}>
                                Six metrics, tracked longitudinally. Transparent data, no cherry-picking.
                            </p>
                        </div>
                    </AnimateIn>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
                        {measures.map((m, i) => (
                            <AnimateIn key={i} delay={i * 70}>
                                <div style={{
                                    background: OVERLAY,
                                    borderRadius: "16px",
                                    padding: "32px",
                                    border: "1px solid rgba(255,255,255,0.06)",
                                    height: "100%",
                                    boxSizing: "border-box" as const,
                                    position: "relative" as const,
                                    overflow: "hidden",
                                }}>
                                    {/* Number watermark */}
                                    <div style={{ position: "absolute", top: "12px", right: "16px", fontFamily: sora, fontWeight: 900, fontSize: "52px", color: "rgba(245,166,35,0.06)", lineHeight: 1, userSelect: "none" as const }}>
                                        {m.num}
                                    </div>
                                    <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "rgba(245,166,35,0.12)", display: "flex", alignItems: "center", justifyContent: "center", color: AMBER, marginBottom: "20px" }}>
                                        {m.icon}
                                    </div>
                                    <h3 style={{ fontFamily: sora, fontWeight: 700, fontSize: "18px", color: WHITE, marginBottom: "8px" }}>{m.title}</h3>
                                    <p style={{ fontFamily: dm, fontSize: "15px", color: "rgba(255,255,255,0.55)", lineHeight: 1.65, marginBottom: "14px" }}>{m.text}</p>
                                    <div style={{ fontFamily: dm, fontWeight: 600, fontSize: "13px", color: AMBER }}>{m.highlight}</div>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════
                SECTION 4 — STORIES FROM THE FIELD
            ══════════════════════════════════════════════════ */}
            <section style={{ background: SURF, padding: "96px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "64px" }}>
                            <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>STORIES</span>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px", lineHeight: 1.15 }}>
                                Stories from the Field
                            </h2>
                        </div>
                    </AnimateIn>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
                        {stories.map((s, i) => (
                            <AnimateIn key={i} delay={i * 80}>
                                <div style={{ background: WHITE, borderRadius: "20px", overflow: "hidden", border: `1px solid ${MIST}`, height: "100%", boxSizing: "border-box" as const, display: "flex", flexDirection: "column" as const, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                                    {/* Photo area */}
                                    <div style={{ height: "200px", background: s.color, position: "relative" as const, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                        {/* Avatar */}
                                        <div style={{ width: "96px", height: "96px", borderRadius: "50%", background: INK, display: "flex", alignItems: "center", justifyContent: "center", border: `3px solid ${s.accent}`, boxShadow: `0 0 0 6px ${s.color}` }}>
                                            <span style={{ fontFamily: sora, fontWeight: 800, fontSize: "40px", color: s.accent }}>{s.initial}</span>
                                        </div>
                                        {/* Training badge */}
                                        <div style={{ position: "absolute", bottom: "14px", left: "14px", background: INK, borderRadius: "8px", padding: "6px 12px" }}>
                                            <span style={{ fontFamily: dm, fontWeight: 600, fontSize: "11px", color: s.accent }}>{s.role}</span>
                                            <span style={{ fontFamily: dm, fontSize: "11px", color: "rgba(255,255,255,0.4)", marginLeft: "6px" }}>· {s.weeks}</span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div style={{ padding: "28px", flex: 1, display: "flex", flexDirection: "column" as const }}>
                                        <h3 style={{ fontFamily: sora, fontWeight: 800, fontSize: "22px", color: INK, marginBottom: "20px" }}>{s.name}</h3>

                                        {/* Before / After */}
                                        <div style={{ display: "flex", flexDirection: "column" as const, gap: "10px", marginBottom: "20px" }}>
                                            <div style={{ background: SURF, borderRadius: "10px", padding: "12px 14px" }}>
                                                <div style={{ fontFamily: dm, fontWeight: 700, fontSize: "10px", color: SLATE, textTransform: "uppercase" as const, letterSpacing: "0.1em", marginBottom: "4px" }}>Before</div>
                                                <p style={{ fontFamily: dm, fontSize: "13px", color: SLATE, lineHeight: 1.5 }}>{s.before}</p>
                                            </div>
                                            <div style={{ background: `rgba(245,166,35,0.07)`, borderRadius: "10px", padding: "12px 14px", border: `1px solid rgba(245,166,35,0.2)` }}>
                                                <div style={{ fontFamily: dm, fontWeight: 700, fontSize: "10px", color: AMBER, textTransform: "uppercase" as const, letterSpacing: "0.1em", marginBottom: "4px" }}>After</div>
                                                <p style={{ fontFamily: dm, fontSize: "13px", color: INK, lineHeight: 1.5, fontWeight: 500 }}>{s.after}</p>
                                            </div>
                                        </div>

                                        {/* Quote */}
                                        <div style={{ flex: 1, borderTop: `1px solid ${MIST}`, paddingTop: "18px" }}>
                                            <Quote size={16} style={{ color: AMBER, marginBottom: "8px" }} />
                                            <p style={{ fontFamily: dm, fontSize: "14px", color: SLATE, lineHeight: 1.75, fontStyle: "italic" }}>{s.quote}</p>
                                        </div>
                                    </div>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════
                SECTION 5 — TESTIMONIALS
            ══════════════════════════════════════════════════ */}
            <section style={{ background: INK, padding: "96px 0", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontSize: "400px", fontFamily: sora, fontWeight: 900, color: "rgba(245,166,35,0.025)", lineHeight: 1, pointerEvents: "none", userSelect: "none" }}>&ldquo;</div>

                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px", position: "relative", zIndex: 1 }}>
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "64px" }}>
                            <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>PARTNER VOICES</span>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: WHITE, letterSpacing: "-1px", lineHeight: 1.15 }}>
                                What Our Partners Say
                            </h2>
                        </div>
                    </AnimateIn>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", marginBottom: "64px" }}>
                        {testimonials.map((t, i) => (
                            <AnimateIn key={i} delay={i * 80}>
                                <div style={{
                                    background: OVERLAY,
                                    borderRadius: "20px",
                                    padding: "36px 32px",
                                    border: "1px solid rgba(255,255,255,0.06)",
                                    height: "100%",
                                    boxSizing: "border-box" as const,
                                    display: "flex",
                                    flexDirection: "column" as const,
                                }}>
                                    {/* Big quote mark */}
                                    <div style={{ fontFamily: sora, fontWeight: 900, fontSize: "64px", color: AMBER, lineHeight: 0.8, marginBottom: "20px", opacity: 0.5 }}>&ldquo;</div>

                                    <p style={{ fontFamily: dm, fontSize: "16px", color: "rgba(255,255,255,0.80)", lineHeight: 1.8, flex: 1, fontStyle: "italic", marginBottom: "24px" }}>
                                        {t.quote}
                                    </p>

                                    <div style={{ paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                                        <div style={{ fontFamily: sora, fontWeight: 700, fontSize: "14px", color: WHITE }}>{t.name}</div>
                                        <div style={{ fontFamily: dm, fontSize: "13px", color: AMBER, marginTop: "3px" }}>{t.org}</div>
                                    </div>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>

                    {/* CTAs */}
                    <AnimateIn delay={100}>
                        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
                            <Link href="/contact" className="btn-primary">
                                Partner With Us <ArrowRight size={16} />
                            </Link>
                            <Link href="/contact" className="btn-ghost-white">
                                Fund Our Work
                            </Link>
                        </div>
                    </AnimateIn>
                </div>
            </section>

            <CTABanner />
        </>
    );
}
