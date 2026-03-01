import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import CTABanner from "@/components/layout/CTABanner";
import AnimateIn from "@/components/ui/AnimateIn";

export const metadata: Metadata = {
    title: "Training Programs | Even Academy",
    description:
        "Four training verticals: Mobility, Platform Economy, EV & Green Energy, AI & Digital Tech. 6–12 week programs with guaranteed employer interviews.",
};

const INK = "#0D0F1C";
const AMBER = "#F5A623";
const WHITE = "#ffffff";
const SLATE = "#6B7280";
const SURF = "#F4F4F0";
const WARM = "#F9F7F4";
const MIST = "#D1D5DB";
const sora = "Sora, 'Helvetica Neue', Arial, sans-serif";
const dm = "'DM Sans', 'Helvetica Neue', Arial, sans-serif";

const crossCutting = [
    { title: "Workplace Safety", desc: "Sexual harassment awareness, reporting mechanisms, self-defense basics, rights and protections under law." },
    { title: "Professional Communication", desc: "Workplace etiquette, email basics, handling conflicts, asking for help, speaking up." },
    { title: "Financial Literacy", desc: "Understanding payslips, opening bank accounts, avoiding predatory loans, basic budgeting." },
    { title: "Know Your Rights", desc: "Minimum wage, working hours, maternity benefits, grievance redressal, where to get help." },
];



export default function ProgramsPage() {
    const trainingModules = [
        {
            num: "01", emoji: "🛵", title: "Mobility Training",
            image: "/images/training-mobility.jpg",
            subtitle: "Two-Wheeler Riding Training by Honda",
            count: 1200, total: 2000,
            persona: "18+ years old women from resource-poor communities, functionally literate.",
            desc: "From honing their driving skills to mastering efficient route planning and understanding the nuances of cargo handling, our mobility training ensures that these women are not just employees but skilled professionals capable of excelling in their roles.",
            outcomes: ["Traffic education & road safety rules", "Use of controls & vehicle mechanism", "Defensive driving techniques", "Vehicle maintenance & minor repairs", "GPS navigation & route planning", "Public road safety & confidence"],
            bg: WARM,
        },
        {
            num: "02", emoji: "🥋", title: "Self-Defense Training",
            image: "/images/training-selfdefense.jpg",
            subtitle: "Self Defence Training by Delhi Police",
            count: 700, total: 2000,
            persona: "18+ years old women from resource-poor communities, functionally literate.",
            desc: "We prioritize the safety and well-being of our women workforce. As part of our commitment to empowering women, we offer self-defense training programs that go beyond physical techniques — building confidence and resilience.",
            outcomes: ["Practical personal safety techniques", "Situational awareness training", "Strategies for challenging situations", "Confidence and assertiveness building", "Workplace safety protocols", "Reporting mechanisms and rights"],
            bg: SURF,
        },
        {
            num: "03", emoji: "📦", title: "Logistics Training",
            image: "/images/training-logistics.jpg",
            subtitle: "Logistics Specific Training",
            count: 2000, total: 2000,
            persona: "18+ years old women from resource-poor communities, functionally literate.",
            desc: "Women receive specialized logistics training designed to equip them with essential skills for the e-commerce industry. Training is co-designed with hiring partners including Amazon, Flipkart, and Zepto.",
            outcomes: ["Inventory management & stock counting", "Order processing & fulfillment", "Packaging standards & quality control", "Efficient distribution techniques", "Technology-driven logistics systems", "Supply chain optimization basics"],
            bg: WARM,
        },
        {
            num: "04", emoji: "💼", title: "Soft Skills Training",
            image: "/images/training-softskills.jpg",
            subtitle: "Employability Skills Training",
            count: 500, total: 2000,
            persona: "18+ years old women from resource-poor communities, functionally literate.",
            desc: "Women undergo valuable soft skills training to enhance their professional development. This training not only equips them with essential tools for their careers but also fosters personal growth and empowers them to excel in all aspects of life.",
            outcomes: ["Communication skills & workplace etiquette", "Teamwork & collaboration", "Time management & punctuality", "Problem-solving & critical thinking", "Customer service etiquette", "Conflict resolution & assertiveness"],
            bg: SURF,
        },
    ];

    return (
        <>
            {/* HERO */}
            <section style={{ background: INK, paddingTop: "140px", paddingBottom: "80px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, right: 0, width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(245,166,35,0.07) 0%, transparent 65%)", pointerEvents: "none" }} />
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px", position: "relative", zIndex: 1 }}>
                    <AnimateIn>
                        <span className="eyebrow">OUR PROGRAMS</span>
                        <h1 style={{ fontFamily: sora, fontWeight: 800, fontSize: "clamp(36px, 5vw, 64px)", color: WHITE, lineHeight: 1.06, letterSpacing: "-2px", marginBottom: "20px" }}>
                            Four Programs. One Mission.
                        </h1>
                        <p style={{ fontFamily: dm, fontSize: "20px", color: "rgba(255,255,255,0.65)", lineHeight: 1.7, maxWidth: "600px", marginBottom: "40px" }}>
                            We prepare women for India&apos;s fastest-growing sectors through four verticals.
                        </p>
                    </AnimateIn>
                    {/* Tab nav */}
                    <AnimateIn delay={100}>
                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                            {[
                                { label: "Mobility", href: "#mobility" },
                                { label: "Self-Defense", href: "#self-defense" },
                                { label: "Logistics", href: "#logistics" },
                                { label: "Soft Skills", href: "#soft-skills" },
                            ].map((tab) => (
                                <a key={tab.href} href={tab.href}
                                    className="program-tab-link"
                                    style={{ fontFamily: dm, fontWeight: 600, fontSize: "14px", color: "rgba(255,255,255,0.75)", textDecoration: "none", padding: "10px 20px", borderRadius: "100px", border: "1.5px solid rgba(255,255,255,0.18)", transition: "all 0.2s" }}
                                >
                                    {tab.label}
                                </a>
                            ))}
                        </div>
                    </AnimateIn>
                </div>
            </section>

            {/* ═══ JOURNEY DIAGRAM — What We Do ═══ */}
            <section style={{ background: WARM, padding: "96px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "64px" }}>
                            <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>THE JOURNEY</span>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px" }}>
                                From Unskilled to Unstoppable
                            </h2>
                            <p style={{ fontFamily: dm, fontSize: "17px", color: SLATE, marginTop: "12px", maxWidth: "560px", margin: "12px auto 0", lineHeight: 1.7 }}>
                                We identify, assess, train, and place — turning untapped potential into real careers.
                            </p>
                        </div>
                    </AnimateIn>

                    {/* Journey flow */}
                    <div style={{ position: "relative" }}>
                        {/* Top row — BEFORE */}
                        <AnimateIn>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0", marginBottom: "40px" }}>
                                {/* Step A */}
                                <div style={{ textAlign: "center", padding: "0 24px" }}>
                                    <div style={{ width: "96px", height: "96px", borderRadius: "50%", background: "rgba(245,166,35,0.1)", border: `2px dashed ${AMBER}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: "40px" }}>👩‍👩‍👧‍👧</div>
                                    <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "13px", color: AMBER, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>Step 1</p>
                                    <h4 style={{ fontFamily: sora, fontWeight: 600, fontSize: "17px", color: INK, marginBottom: "6px" }}>Identify</h4>
                                    <p style={{ fontFamily: dm, fontSize: "14px", color: SLATE, lineHeight: 1.6 }}>Women from resource-poor communities — unskilled, unemployed, underconfident</p>
                                </div>
                                {/* Connector */}
                                <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <div style={{ flex: 1, height: "2px", background: `repeating-linear-gradient(90deg, ${AMBER} 0, ${AMBER} 8px, transparent 8px, transparent 16px)` }} />
                                    <div style={{ width: "96px", height: "96px", borderRadius: "50%", background: INK, border: `2px solid ${AMBER}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 12px", fontSize: "38px", flexShrink: 0 }}>📋</div>
                                    <div style={{ flex: 1, height: "2px", background: `repeating-linear-gradient(90deg, ${AMBER} 0, ${AMBER} 8px, transparent 8px, transparent 16px)` }} />
                                </div>
                                {/* Step B */}
                                <div style={{ textAlign: "center", padding: "0 24px" }}>
                                    <div style={{ width: "96px", height: "96px", borderRadius: "50%", background: "rgba(245,166,35,0.1)", border: `2px dashed ${AMBER}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: "40px" }}>🛵</div>
                                    <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "13px", color: AMBER, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>Step 2</p>
                                    <h4 style={{ fontFamily: sora, fontWeight: 600, fontSize: "17px", color: INK, marginBottom: "6px" }}>Assess & Train</h4>
                                    <p style={{ fontFamily: dm, fontSize: "14px", color: SLATE, lineHeight: 1.6 }}>Skill matrix assessment then mobility, logistics, self-defense & soft skills training</p>
                                </div>
                            </div>
                        </AnimateIn>

                        {/* Down arrow */}
                        <div style={{ textAlign: "center", marginBottom: "40px" }}>
                            <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "48px", height: "48px", borderRadius: "50%", background: AMBER, color: INK, fontSize: "22px" }}>↓</div>
                        </div>

                        {/* Bottom row — AFTER */}
                        <AnimateIn delay={120}>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0" }}>
                                {/* Step C */}
                                <div style={{ textAlign: "center", padding: "0 24px" }}>
                                    <div style={{ width: "96px", height: "96px", borderRadius: "50%", background: "rgba(245,166,35,0.15)", border: `2px solid ${AMBER}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: "40px" }}>🏆</div>
                                    <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "13px", color: AMBER, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>Outcome</p>
                                    <h4 style={{ fontFamily: sora, fontWeight: 600, fontSize: "17px", color: INK, marginBottom: "6px" }}>Skilled & Confident</h4>
                                    <p style={{ fontFamily: dm, fontSize: "14px", color: SLATE, lineHeight: 1.6 }}>Certified, job-ready women with practical skills and workplace confidence</p>
                                </div>
                                {/* Connector */}
                                <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <div style={{ flex: 1, height: "2px", background: `repeating-linear-gradient(90deg, ${AMBER} 0, ${AMBER} 8px, transparent 8px, transparent 16px)` }} />
                                    <div style={{ width: "96px", height: "96px", borderRadius: "50%", background: INK, border: `2px solid ${AMBER}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 12px", fontSize: "38px", flexShrink: 0 }}>🤝</div>
                                    <div style={{ flex: 1, height: "2px", background: `repeating-linear-gradient(90deg, ${AMBER} 0, ${AMBER} 8px, transparent 8px, transparent 16px)` }} />
                                </div>
                                {/* Step D */}
                                <div style={{ textAlign: "center", padding: "0 24px" }}>
                                    <div style={{ width: "96px", height: "96px", borderRadius: "50%", background: "rgba(245,166,35,0.15)", border: `2px solid ${AMBER}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: "40px" }}>💼</div>
                                    <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "13px", color: AMBER, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>Step 3</p>
                                    <h4 style={{ fontFamily: sora, fontWeight: 600, fontSize: "17px", color: INK, marginBottom: "6px" }}>Placed & Employed</h4>
                                    <p style={{ fontFamily: dm, fontSize: "14px", color: SLATE, lineHeight: 1.6 }}>Placed with employer partners: Amazon, Flipkart, Zepto, Ola — with 6-month support</p>
                                </div>
                            </div>
                        </AnimateIn>
                    </div>
                </div>
            </section>

            {/* ═══ TRAINING PROGRESS BARS — Skill Development at Even Academy ═══ */}
            <section style={{ background: INK, padding: "96px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
                            {/* Left — heading */}
                            <div>
                                <span className="eyebrow">PROVEN AT SCALE</span>
                                <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: WHITE, letterSpacing: "-1px", lineHeight: 1.15, marginBottom: "20px" }}>
                                    Training &amp; Skill Development at Even Academy
                                </h2>
                                <p style={{ fontFamily: dm, fontSize: "17px", color: SLATE, lineHeight: 1.8, marginBottom: "32px" }}>
                                    Over <strong style={{ color: AMBER }}>4,400+ women</strong> trained across four modules — all from resource-poor communities, all now working with confidence.
                                </p>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                                    {[
                                        { label: "Total Trained", value: "4,400+" },
                                        { label: "Avg Placement Rate", value: "72%" },
                                        { label: "Training Modules", value: "4" },
                                        { label: "Cities Active", value: "10+" },
                                    ].map((s) => (
                                        <div key={s.label} style={{ background: "rgba(255,255,255,0.04)", borderRadius: "10px", padding: "20px", border: "1px solid rgba(255,255,255,0.08)" }}>
                                            <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "28px", color: AMBER, lineHeight: 1 }}>{s.value}</div>
                                            <p style={{ fontFamily: dm, fontSize: "13px", color: SLATE, marginTop: "6px" }}>{s.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right — progress bars */}
                            <div>
                                <h3 style={{ fontFamily: sora, fontWeight: 600, fontSize: "20px", color: WHITE, marginBottom: "36px" }}>Women Trained per Module</h3>
                                <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                                    {[
                                        { label: "Mobility", count: 1200, max: 2500, color: AMBER },
                                        { label: "Self-Defense", count: 700, max: 2500, color: AMBER },
                                        { label: "Logistics-Specific", count: 2000, max: 2500, color: AMBER },
                                        { label: "Soft Skills", count: 500, max: 2500, color: AMBER },
                                    ].map((bar) => {
                                        const pct = Math.round((bar.count / bar.max) * 100);
                                        return (
                                            <div key={bar.label}>
                                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "10px" }}>
                                                    <span style={{ fontFamily: dm, fontWeight: 600, fontSize: "15px", color: WHITE }}>{bar.label}</span>
                                                    <span style={{ fontFamily: sora, fontWeight: 700, fontSize: "18px", color: bar.color }}>{bar.count.toLocaleString()} women</span>
                                                </div>
                                                <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "100px", height: "12px", overflow: "hidden" }}>
                                                    <div style={{ width: `${pct}%`, height: "100%", background: `linear-gradient(90deg, ${bar.color} 0%, #C47E0A 100%)`, borderRadius: "100px", transition: "width 1s ease" }} />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                                <p style={{ fontFamily: dm, fontSize: "13px", color: "rgba(255,255,255,0.35)", marginTop: "20px" }}>
                                    Numbers reflect completed training cohorts as of 2025
                                </p>
                            </div>
                        </div>
                    </AnimateIn>
                </div>
            </section>

            {/* ═══ FOUR TRAINING MODULES — Detailed Cards ═══ */}
            {trainingModules.map((mod) => (
                <section key={mod.num} id={mod.num === "01" ? "mobility" : mod.num === "02" ? "self-defense" : mod.num === "03" ? "logistics" : "soft-skills"}
                    style={{ background: mod.bg, padding: "96px 0", scrollMarginTop: "80px" }}>
                    <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                        <AnimateIn>
                            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "12px" }}>
                                <span style={{ fontFamily: sora, fontWeight: 800, fontSize: "56px", color: AMBER, lineHeight: 1, opacity: 0.25 }}>{mod.num}</span>
                                <div>
                                    <span className="eyebrow" style={{ marginBottom: "4px" }}>MODULE {mod.num}</span>
                                    <p style={{ fontFamily: dm, fontWeight: 600, fontSize: "13px", color: SLATE }}>in partnership with: {mod.subtitle.split("by ")[1] || "Even Academy"}</p>
                                </div>
                            </div>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px", marginBottom: "40px" }}>
                                {mod.title}
                            </h2>
                        </AnimateIn>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "start" }}>
                            {/* Left */}
                            <AnimateIn>
                                <div>
                                    {/* Photo card with count overlay */}
                                    <div style={{ borderRadius: "16px", overflow: "hidden", height: "220px", position: "relative", marginBottom: "28px", boxShadow: "0 8px 32px rgba(0,0,0,0.18)" }}>
                                        <div style={{ position: "absolute", inset: 0, backgroundImage: `url('${mod.image}')`, backgroundSize: "cover", backgroundPosition: "center" }} />
                                        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(13,15,28,0.6) 0%, rgba(13,15,28,0.15) 100%)" }} />
                                        {/* Count chip */}
                                        <div style={{ position: "absolute", bottom: "16px", left: "16px", background: INK, borderRadius: "10px", padding: "12px 18px", border: `1px solid rgba(245,166,35,0.3)` }}>
                                            <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "28px", color: AMBER, lineHeight: 1 }}>{mod.count.toLocaleString()}+</div>
                                            <p style={{ fontFamily: dm, fontSize: "12px", color: "rgba(255,255,255,0.55)", marginTop: "3px" }}>Women successfully trained</p>
                                        </div>
                                    </div>

                                    <h3 style={{ fontFamily: sora, fontWeight: 600, fontSize: "19px", color: INK, marginBottom: "10px" }}>About This Program</h3>
                                    <p style={{ fontFamily: dm, fontSize: "16px", color: SLATE, lineHeight: 1.8, marginBottom: "24px" }}>{mod.desc}</p>

                                    <div style={{ background: "rgba(245,166,35,0.06)", border: `1px solid rgba(245,166,35,0.2)`, borderRadius: "10px", padding: "20px" }}>
                                        <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "11px", color: AMBER, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>User Persona</p>
                                        <p style={{ fontFamily: dm, fontSize: "14px", color: SLATE, lineHeight: 1.65 }}>{mod.persona}</p>
                                    </div>
                                </div>
                            </AnimateIn>

                            {/* Right — learning outcomes */}
                            <AnimateIn delay={120} from="right">
                                <div style={{ background: WHITE, borderRadius: "16px", border: `1px solid ${MIST}`, padding: "36px", boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.06)" }}>
                                    <p style={{ fontFamily: sora, fontWeight: 700, fontSize: "14px", color: INK, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "20px" }}>
                                        Learning Outcomes
                                    </p>
                                    <div style={{ display: "flex", flexDirection: "column" }}>
                                        {mod.outcomes.map((outcome, i) => (
                                            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "13px 0", borderBottom: i < mod.outcomes.length - 1 ? `1px solid ${MIST}` : "none" }}>
                                                <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "rgba(245,166,35,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px" }}>
                                                    <CheckCircle size={14} style={{ color: AMBER }} />
                                                </div>
                                                <span style={{ fontFamily: dm, fontSize: "15px", color: INK, lineHeight: 1.6 }}>{outcome}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: `1px solid ${MIST}`, display: "flex", gap: "10px", flexWrap: "wrap" }}>
                                        <Link href="/contact" className="btn-primary" style={{ flex: 1, justifyContent: "center" }}>
                                            Enroll Now <ArrowRight size={14} />
                                        </Link>
                                        <Link href="/contact" className="btn-ghost-amber" style={{ flex: 1, justifyContent: "center" }}>
                                            Partner With Us
                                        </Link>
                                    </div>
                                </div>
                            </AnimateIn>
                        </div>
                    </div>
                </section>
            ))}



            {/* CROSS-CUTTING MODULES */}
            <section style={{ background: INK, padding: "96px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "56px" }}>
                            <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>EVERY PROGRAM INCLUDES</span>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: WHITE, letterSpacing: "-1px" }}>
                                Included in Every Program
                            </h2>
                        </div>
                    </AnimateIn>
                    <div className="grid-4">
                        {crossCutting.map((c, i) => (
                            <AnimateIn key={i} delay={i * 80}>
                                <div className="card-dark" style={{ height: "100%" }}>
                                    <div style={{ width: "40px", height: "40px", borderRadius: "8px", background: "rgba(245,166,35,0.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                                        <span style={{ fontFamily: sora, fontWeight: 800, fontSize: "16px", color: AMBER }}>0{i + 1}</span>
                                    </div>
                                    <h4 style={{ fontFamily: sora, fontWeight: 600, fontSize: "18px", color: WHITE, marginBottom: "10px" }}>{c.title}</h4>
                                    <p style={{ fontFamily: dm, fontSize: "14px", color: "rgba(255,255,255,0.55)", lineHeight: 1.7 }}>{c.desc}</p>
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
