import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, TrendingUp, Users, MapPin, Briefcase, Clock, Star, Award, BarChart3 } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";
import CountUp from "@/components/ui/CountUp";

export const metadata: Metadata = {
    title: "Our Impact | Even Academy",
    description:
        "Real outcomes: 2,500+ women trained, 72% placement rate, ₹12k–18k average salary. Stories, statistics, and employer testimonials from Even Academy graduates.",
};

/* ─── TOKENS ─── */
const INK = "#0D0F1C";
const AMBER = "#F5A623";
const WHITE = "#ffffff";
const SLATE = "#6B7280";
const WARM = "#F9F7F4";
const SURF = "#F4F4F0";
const OVERLAY = "#1C1F2E";
const MIST = "#E5E7EB";
const sora = "Sora, 'Helvetica Neue', Arial, sans-serif";
const dm = "'DM Sans', 'Helvetica Neue', Arial, sans-serif";

/* ─── DATA ─── */
const impactStats = [
    { value: 2500, suffix: "+", label: "Women Trained", icon: <Users size={22} strokeWidth={1.5} /> },
    { value: 1800, suffix: "+", label: "Work Transitions", icon: <TrendingUp size={22} strokeWidth={1.5} /> },
    { value: 10, suffix: "+", label: "Cities Across India", icon: <MapPin size={22} strokeWidth={1.5} /> },
    { value: 72, suffix: "%", label: "Placement Rate (6 mo.)", icon: <Briefcase size={22} strokeWidth={1.5} /> },
    { value: 40, suffix: "+", label: "Employer Partners", icon: <Star size={22} strokeWidth={1.5} /> },
    { value: 20, suffix: "%", label: "Higher Retention vs. Industry Avg", icon: <BarChart3 size={22} strokeWidth={1.5} /> },
    { value: 6, suffix: " Months", label: "Post-Placement Support", icon: <Clock size={22} strokeWidth={1.5} /> },
    { value: 85, suffix: "%", label: "Training Completion Rate", icon: <Award size={22} strokeWidth={1.5} /> },
];

const measurements = [
    { num: "85%", title: "Training Completion", desc: "85% of enrolled women complete the full program, compared to an industry average of 60% for similar cohorts." },
    { num: "72%", title: "Job Placement", desc: "Hired within 6 months of graduation. We track employer name, role, and starting salary for every graduate." },
    { num: "3→12", title: "Long-Term Retention", desc: "We follow up at 3, 6, and 12 months. Over 70% of placed graduates are still employed at the 12-month mark." },
    { num: "40%", title: "Income Growth", desc: "Average household income increases by 40% within one year of a graduate entering the workforce." },
    { num: "89%", title: "Confidence & Mobility", desc: "Self-reported improvement in independence, confidence using public transport, and workplace navigation." },
    { num: "4.2/5", title: "Employer Satisfaction", desc: "Average rating from our 40+ hiring partners when asked if they would hire another Even Academy graduate." },
];

const stories = [
    {
        name: "Vandana",
        city: "Delhi",
        program: "Mobility + Platform Economy",
        before: "Garment factory worker — ₹8,000/month, 2-hour daily commute each way",
        after: "Dark store associate at Zepto — ₹14,000/month, 20-minute commute by scooter",
        quote: "I was scared of traffic. Now I ride to work every day. My husband respects that I earn more than I used to.",
        color: "rgba(245,166,35,0.1)",
    },
    {
        name: "Tanishka",
        city: "Pune",
        program: "EV & Green Energy",
        before: "Unemployed, 12th pass, dependent on family income",
        after: "Assembly line operator at Ola Electric — steady income, PF benefits",
        quote: "I never thought I could work with machines. Now I'm teaching my younger sister to think bigger.",
        color: "rgba(99,102,241,0.08)",
    },
    {
        name: "Priya",
        city: "Bangalore",
        program: "AI & Digital Tech",
        before: "Home-based tailoring — ₹6,000/month, no career path",
        after: "Remote customer support role — ₹12,000/month, working from home",
        quote: "I work from home now, but it's real work with real pay. My in-laws respect me more.",
        color: "rgba(16,185,129,0.08)",
    },
];

const testimonials = [
    {
        quote: "Even Academy doesn't just send us resumes. They send us job-ready candidates who stay.",
        author: "HR Head",
        company: "Zepto",
    },
    {
        quote: "Their training is the only one that actually prepares women for factory work — not just technical skills, but the reality of being the only woman on the floor.",
        author: "Operations Manager",
        company: "Ola Electric",
    },
    {
        quote: "We tried hiring women directly. 80% quit within 3 months. With Even graduates, retention is over 70%. That's the difference proper training makes.",
        author: "Logistics Partner",
        company: "Flipkart",
    },
];

export default function ImpactPage() {
    return (
        <>
            {/* ─── HERO ─── */}
            <section style={{ background: INK, paddingTop: "152px", paddingBottom: "80px", position: "relative", overflow: "hidden" }}>
                {/* Amber glow */}
                <div style={{
                    position: "absolute", top: "-100px", right: "-100px",
                    width: "600px", height: "600px", borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(245,166,35,0.07) 0%, transparent 65%)",
                    pointerEvents: "none",
                }} />
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: AMBER, marginBottom: "16px" }}>
                            OUR IMPACT
                        </p>
                        <h1 style={{
                            fontFamily: sora, fontWeight: 800,
                            fontSize: "clamp(44px, 5.5vw, 72px)", color: WHITE,
                            lineHeight: 1.05, letterSpacing: "-2.5px", marginBottom: "24px",
                            maxWidth: "700px",
                        }}>
                            Real Women.<br />Real Work.<br /><span style={{ color: AMBER }}>Real Change.</span>
                        </h1>
                        <p style={{ fontFamily: dm, fontSize: "19px", color: "rgba(255,255,255,0.6)", lineHeight: 1.78, maxWidth: "560px" }}>
                            We track what matters — not just training completion, but workforce outcomes across 6 and 12 months.
                        </p>
                    </AnimateIn>
                </div>
            </section>

            {/* ─── 8 STATS GRID ─── */}
            <section style={{ background: OVERLAY, padding: "72px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
                        {impactStats.map((s, i) => (
                            <AnimateIn key={i} delay={i * 55}>
                                <div style={{
                                    background: "rgba(255,255,255,0.04)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                    borderTop: `3px solid ${AMBER}`,
                                    borderRadius: "14px",
                                    padding: "28px 20px",
                                    textAlign: "center",
                                }}>
                                    <div style={{ color: AMBER, display: "flex", justifyContent: "center", marginBottom: "14px", opacity: 0.7 }}>
                                        {s.icon}
                                    </div>
                                    <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "42px", color: AMBER, lineHeight: 1, marginBottom: "8px" }}>
                                        <CountUp end={s.value} prefix={s.value === 12 ? "₹" : ""} suffix={s.suffix} />
                                    </div>
                                    <p style={{ fontFamily: dm, fontSize: "12px", color: "rgba(255,255,255,0.5)", fontWeight: 500, lineHeight: 1.5 }}>
                                        {s.label}
                                    </p>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── HOW WE MEASURE ─── */}
            <section style={{ background: WARM, padding: "80px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "56px" }}>
                            <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: AMBER, marginBottom: "14px" }}>
                                MEASUREMENT FRAMEWORK
                            </p>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px" }}>
                                How We Measure Impact
                            </h2>
                            <p style={{ fontFamily: dm, fontSize: "16px", color: SLATE, marginTop: "16px", lineHeight: 1.7, maxWidth: "560px", margin: "16px auto 0" }}>
                                We measure outcomes at every stage — from the day she walks in to one year after placement.
                            </p>
                        </div>
                    </AnimateIn>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
                        {measurements.map((m, i) => (
                            <AnimateIn key={i} delay={i * 70}>
                                <div style={{
                                    background: WHITE,
                                    border: `1px solid ${MIST}`,
                                    borderRadius: "16px",
                                    padding: "32px 28px",
                                    height: "100%",
                                    boxShadow: "0 1px 4px rgba(0,0,0,0.04), 0 4px 20px rgba(0,0,0,0.04)",
                                }}>
                                    <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "48px", color: AMBER, lineHeight: 1, marginBottom: "14px" }}>
                                        {m.num}
                                    </div>
                                    <h4 style={{ fontFamily: sora, fontWeight: 700, fontSize: "17px", color: INK, marginBottom: "10px" }}>
                                        {m.title}
                                    </h4>
                                    <p style={{ fontFamily: dm, fontSize: "14px", color: SLATE, lineHeight: 1.75 }}>
                                        {m.desc}
                                    </p>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── GRADUATE STORIES ─── */}
            <section style={{ background: SURF, padding: "80px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "56px" }}>
                            <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: AMBER, marginBottom: "14px" }}>
                                GRADUATE STORIES
                            </p>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px" }}>
                                Stories from the Field
                            </h2>
                        </div>
                    </AnimateIn>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
                        {stories.map((s, i) => (
                            <AnimateIn key={i} delay={i * 90}>
                                <div style={{
                                    background: WHITE,
                                    border: `1px solid ${MIST}`,
                                    borderRadius: "16px",
                                    overflow: "hidden",
                                    height: "100%",
                                    display: "flex",
                                    flexDirection: "column",
                                    boxShadow: "0 1px 4px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.05)",
                                }}>
                                    {/* Coloured top band */}
                                    <div style={{ background: s.color, padding: "28px 28px 20px" }}>
                                        <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "10px", color: AMBER, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "8px" }}>
                                            {s.program} — {s.city}
                                        </p>
                                        <h3 style={{ fontFamily: sora, fontWeight: 800, fontSize: "26px", color: INK, marginBottom: "0" }}>
                                            {s.name}
                                        </h3>
                                    </div>

                                    {/* Story content */}
                                    <div style={{ padding: "24px 28px", flex: 1, display: "flex", flexDirection: "column" }}>
                                        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "20px" }}>
                                            <div>
                                                <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "10px", color: SLATE, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>
                                                    BEFORE
                                                </p>
                                                <p style={{ fontFamily: dm, fontSize: "14px", color: SLATE, lineHeight: 1.7 }}>{s.before}</p>
                                            </div>
                                            <div style={{ borderLeft: `3px solid ${AMBER}`, paddingLeft: "14px" }}>
                                                <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "10px", color: AMBER, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>
                                                    AFTER
                                                </p>
                                                <p style={{ fontFamily: dm, fontSize: "14px", color: INK, fontWeight: 600, lineHeight: 1.7 }}>{s.after}</p>
                                            </div>
                                        </div>

                                        {/* Quote */}
                                        <div style={{
                                            marginTop: "auto",
                                            background: SURF,
                                            borderRadius: "10px",
                                            padding: "16px 18px",
                                        }}>
                                            <p style={{
                                                fontFamily: dm, fontStyle: "italic",
                                                fontSize: "14px", color: INK, lineHeight: 1.75,
                                            }}>
                                                &ldquo;{s.quote}&rdquo;
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── PARTNER TESTIMONIALS ─── */}
            <section style={{ background: INK, padding: "80px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "56px" }}>
                            <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: AMBER, marginBottom: "14px" }}>
                                PARTNER VOICES
                            </p>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: WHITE, letterSpacing: "-1px" }}>
                                What Our Partners Say
                            </h2>
                        </div>
                    </AnimateIn>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
                        {testimonials.map((t, i) => (
                            <AnimateIn key={i} delay={i * 90}>
                                <div style={{
                                    background: OVERLAY,
                                    border: "1px solid rgba(255,255,255,0.06)",
                                    borderRadius: "16px",
                                    padding: "36px 32px",
                                    height: "100%",
                                    display: "flex",
                                    flexDirection: "column",
                                    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                                }}>
                                    <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "72px", lineHeight: 0.7, color: AMBER, opacity: 0.25, marginBottom: "20px" }}>
                                        &ldquo;
                                    </div>
                                    <p style={{ fontFamily: dm, fontSize: "16px", color: "rgba(255,255,255,0.78)", lineHeight: 1.78, marginBottom: "24px", flex: 1 }}>
                                        {t.quote}
                                    </p>
                                    <div style={{ display: "flex", alignItems: "center", gap: "12px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                                        <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(245,166,35,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <span style={{ fontFamily: sora, fontWeight: 800, fontSize: "14px", color: AMBER }}>
                                                {t.company.charAt(0)}
                                            </span>
                                        </div>
                                        <div>
                                            <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "13px", color: WHITE }}>{t.author}</p>
                                            <p style={{ fontFamily: dm, fontSize: "12px", color: AMBER }}>{t.company}</p>
                                        </div>
                                    </div>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── BOTTOM CTA ─── */}
            <section style={{ background: AMBER, padding: "72px 0", textAlign: "center" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(13,15,28,0.6)", marginBottom: "14px" }}>
                            JOIN THE MOVEMENT
                        </p>
                        <h2 style={{ fontFamily: sora, fontWeight: 800, fontSize: "clamp(28px, 3.5vw, 48px)", color: INK, letterSpacing: "-1.5px", marginBottom: "16px" }}>
                            Be Part of the Change
                        </h2>
                        <p style={{ fontFamily: dm, fontSize: "17px", color: "rgba(13,15,28,0.65)", marginBottom: "36px", maxWidth: "480px", margin: "0 auto 36px" }}>
                            Hire our graduates, fund our programs, or partner on research. Every connection multiplies impact.
                        </p>
                        <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
                            <Link href="/advisory" style={{
                                display: "inline-flex", alignItems: "center", gap: "8px",
                                background: INK, color: WHITE, fontFamily: dm, fontWeight: 700,
                                fontSize: "15px", padding: "13px 28px", borderRadius: "8px",
                                textDecoration: "none", minHeight: "48px",
                            }}>
                                Partner With Us <ArrowRight size={16} />
                            </Link>
                            <Link href="/contact" style={{
                                display: "inline-flex", alignItems: "center", gap: "8px",
                                background: "rgba(13,15,28,0.12)", color: INK, fontFamily: dm, fontWeight: 600,
                                fontSize: "15px", padding: "13px 28px", borderRadius: "8px",
                                textDecoration: "none", border: "1.5px solid rgba(13,15,28,0.25)", minHeight: "48px",
                            }}>
                                Fund Our Work <ArrowRight size={16} />
                            </Link>
                        </div>
                    </AnimateIn>
                </div>
            </section>
        </>
    );
}
