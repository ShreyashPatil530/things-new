import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle, Smartphone, Bike, Package, Zap, Brain } from "lucide-react";
import CTABanner from "@/components/layout/CTABanner";
import AnimateIn from "@/components/ui/AnimateIn";

export const metadata: Metadata = {
    title: "Women's Workforce Training Programs | Even Academy",
    description:
        "Four specialized training verticals: Mobility, Platform Economy, EV & Green Energy, and AI. Industry-aligned curriculums and guaranteed hiring interviews.",
    alternates: {
        canonical: "/programs",
    }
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
    { title: "Workplace Safety", desc: "Sexual harassment awareness, reporting mechanisms, self-defense basics, and rights under law." },
    { title: "Professional Communication", desc: "Workplace etiquette, handling conflicts, digital communication, and assertiveness." },
    { title: "Financial Literacy", desc: "Understanding payslips, bank accounts, digital payments, and basic budgeting / savings." },
    { title: "Know Your Rights", desc: "Minimum wage, working hours, maternity benefits, and grievance redressal mechanisms." },
];

const trainingModules = [
    {
        num: "01",
        id: "mobility",
        icon: <Bike size={24} />,
        title: "Mobility Training",
        image: "/images/training-mobility.jpg",
        subtitle: "Two-Wheeler & Three-Wheeler Training",
        count: 1200,
        persona: "18+ years old women from resource-poor communities who want to break into logistics or driving roles.",
        desc: "From basic orientation to advanced route planning and cargo handling. We ensure women are skilled professionals capable of navigating urban environments with total confidence.",
        outcomes: [
            "Traffic education & road safety rules",
            "Vehicle mechanism & defensive driving",
            "GPS navigation & efficient routing",
            "Basic maintenance & minor repairs",
            "Cargo handling & customer interaction",
            "Street confidence & safety protocols"
        ],
        bg: WARM,
    },
    {
        num: "02",
        id: "platform",
        icon: <Package size={24} />,
        title: "Platform Economy Skills",
        image: "/images/training-logistics.jpg",
        subtitle: "Warehouse & Gig Economy Readiness",
        count: 2000,
        persona: "Women looking for roles in e-commerce, dark stores, and hyperlocal delivery hubs.",
        desc: "Training co-designed with hiring partners like Amazon and Zepto. We prepare women for the fast-paced world of digital fulfillment and warehouse operations.",
        outcomes: [
            "Inventory management & stock counting",
            "Order processing & fulfillment workflows",
            "Technology-driven logistics systems",
            "Quality control & packaging standards",
            "Digital device literacy for work apps",
            "Safety in high-traffic warehouses"
        ],
        bg: SURF,
    },
    {
        num: "03",
        id: "ev",
        icon: <Zap size={24} />,
        title: "EV & Green Energy",
        image: "/images/training-selfdefense.jpg", // Placeholder until EV image available
        subtitle: "Manufacturing & Service Operations",
        count: 450,
        persona: "Women interested in technical roles within the emerging green energy and EV value chains.",
        desc: "Specialized training for EV assembly lines, service centers, and charging infrastructure operations. We prepare women for future-proof jobs in a sustainable economy.",
        outcomes: [
            "EV component assembly & mechanisms",
            "Safety protocols for high-voltage systems",
            "Charging station operation & troubleshooting",
            "Service center diagnostics & floor work",
            "Tools and industrial equipment usage",
            "Quality assurance in manufacturing"
        ],
        bg: WARM,
    },
    {
        num: "04",
        id: "ai",
        icon: <Brain size={24} />,
        title: "AI & Digital Tech",
        image: "/images/training-softskills.jpg", // Placeholder until AI image available
        subtitle: "Digital Literacy & Future Skills",
        count: 500,
        persona: "Women entering office, retail, or remote work roles requiring digital fluency and AI tool usage.",
        desc: "Equipping women with the digital tools needed for modern workplaces. From basic software to AI-enabled workflows, we bridge the digital gender divide.",
        outcomes: [
            "Modern workplace software & tools",
            "Basic AI usage for productivity",
            "Information management & digital safety",
            "Collaboration tools (Slack, Teams, etc.)",
            "Data entry and accuracy standards",
            "Remote work readiness & etiquette"
        ],
        bg: SURF,
    },
];

export default function ProgramsPage() {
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
                            We prepare women for India&apos;s fastest-growing sectors through four specialized verticals.
                        </p>
                    </AnimateIn>
                    {/* Tab nav */}
                    <AnimateIn delay={100}>
                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                            {trainingModules.map((mod) => (
                                <Link key={mod.id} href={`#${mod.id}`}
                                    style={{
                                        fontFamily: dm, fontWeight: 600, fontSize: "14px",
                                        color: "rgba(255,255,255,0.75)", textDecoration: "none",
                                        padding: "10px 20px", borderRadius: "100px",
                                        border: "1.5px solid rgba(255,255,255,0.18)",
                                        transition: "all 0.2s"
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = AMBER; e.currentTarget.style.color = AMBER; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)"; e.currentTarget.style.color = "rgba(255,255,255,0.75)"; }}
                                >
                                    {mod.title}
                                </Link>
                            ))}
                        </div>
                    </AnimateIn>
                </div>
            </section>

            {/* ═══ JOURNEY DIAGRAM ═══ */}
            <section style={{ background: WARM, padding: "96px 0" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "64px" }}>
                            <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>THE JOURNEY</span>
                            <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px" }}>
                                From Identification to Placement
                            </h2>
                            <p style={{ fontFamily: dm, fontSize: "17px", color: SLATE, marginTop: "12px", maxWidth: "560px", margin: "12px auto 0", lineHeight: 1.7 }}>
                                We identify, assess, train, and place — turning untapped potential into real livelihoods.
                            </p>
                        </div>
                    </AnimateIn>

                    <div style={{ position: "relative" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }}>
                            {[
                                { step: "Step 1", title: "Identify", desc: "Women from resource-poor communities — unemployed and underconfident.", emoji: "👩" },
                                { step: "Step 2", title: "Assess", desc: "Digital and physical assessments to map latent skills to the right vertical.", emoji: "📊" },
                                { step: "Step 3", title: "Train", desc: "6–12 week intensive technical, behavioral, and safety training modules.", emoji: "🎓" },
                                { step: "Step 4", title: "Place", desc: "Direct placement with partners like Amazon, Flipkart, Zepto, and Ola.", emoji: "💼" },
                            ].map((s, i) => (
                                <AnimateIn key={i} delay={i * 100}>
                                    <div style={{ textAlign: "center" }}>
                                        <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "rgba(245,166,35,0.1)", border: `2px solid ${AMBER}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: "32px", position: "relative" }}>
                                            {s.emoji}
                                            {i < 3 && (
                                                <div style={{ position: "absolute", top: "50%", right: "-30px", width: "20px", height: "2px", background: AMBER, opacity: 0.3 }} />
                                            )}
                                        </div>
                                        <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "11px", color: AMBER, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>{s.step}</p>
                                        <h4 style={{ fontFamily: sora, fontWeight: 600, fontSize: "18px", color: INK, marginBottom: "8px" }}>{s.title}</h4>
                                        <p style={{ fontFamily: dm, fontSize: "14px", color: SLATE, lineHeight: 1.6 }}>{s.desc}</p>
                                    </div>
                                </AnimateIn>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══ FOUR TRAINING MODULES ═══ */}
            {trainingModules.map((mod) => (
                <section key={mod.num} id={mod.id}
                    style={{ background: mod.bg, padding: "96px 0", scrollMarginTop: "80px" }}>
                    <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
                        <AnimateIn>
                            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "12px" }}>
                                <span style={{ fontFamily: sora, fontWeight: 800, fontSize: "56px", color: AMBER, lineHeight: 1, opacity: 0.25 }}>{mod.num}</span>
                                <div>
                                    <span className="eyebrow" style={{ marginBottom: "4px" }}>MODULE {mod.num}</span>
                                    <p style={{ fontFamily: dm, fontWeight: 600, fontSize: "13px", color: SLATE }}>{mod.subtitle}</p>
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
                                    <div
                                        role="img"
                                        aria-label={mod.title}
                                        style={{
                                            borderRadius: "16px", overflow: "hidden", height: "260px",
                                            position: "relative", marginBottom: "28px",
                                            boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
                                            backgroundImage: `url('${mod.image}')`,
                                            backgroundSize: "cover",
                                            backgroundPosition: "center"
                                        }}
                                    >
                                        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(13,15,28,0.6) 0%, rgba(13,15,28,0.15) 100%)" }} />
                                        <div style={{ position: "absolute", bottom: "16px", left: "16px", background: INK, borderRadius: "10px", padding: "12px 18px", border: `1px solid rgba(245,166,35,0.3)` }}>
                                            <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "28px", color: AMBER, lineHeight: 1 }}>{mod.count.toLocaleString()}+</div>
                                            <p style={{ fontFamily: dm, fontSize: "12px", color: "rgba(255,255,255,0.55)", marginTop: "3px" }}>Women trained in this module</p>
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

                            {/* Right — outcomes */}
                            <AnimateIn delay={120} from="right">
                                <div style={{ background: WHITE, borderRadius: "16px", border: `1px solid ${MIST}`, padding: "36px", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
                                    <p style={{ fontFamily: sora, fontWeight: 700, fontSize: "14px", color: INK, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "20px" }}>
                                        Learning Outcomes
                                    </p>
                                    <div style={{ display: "flex", flexDirection: "column" }}>
                                        {mod.outcomes.map((outcome, i) => (
                                            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "13px 0", borderBottom: i < mod.outcomes.length - 1 ? `1px solid rgba(0,0,0,0.05)` : "none" }}>
                                                <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "rgba(245,166,35,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px" }}>
                                                    <CheckCircle size={14} style={{ color: AMBER }} />
                                                </div>
                                                <span style={{ fontFamily: dm, fontSize: "15px", color: INK, lineHeight: 1.6 }}>{outcome}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div style={{ marginTop: "32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                                        <Link href="/contact" className="btn-primary" style={{ justifyContent: "center" }}>
                                            Enroll Now
                                        </Link>
                                        <Link href="/contact" className="btn-ghost-amber" style={{ justifyContent: "center" }}>
                                            Hire Graduates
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
                                Cross-Cutting Skills for All Graduates
                            </h2>
                        </div>
                    </AnimateIn>
                    <div className="grid-4">
                        {crossCutting.map((c, i) => (
                            <AnimateIn key={i} delay={i * 80}>
                                <div className="card-dark" style={{ height: "100%" }}>
                                    <h4 style={{ fontFamily: sora, fontWeight: 600, fontSize: "18px", color: WHITE, marginBottom: "12px" }}>{c.title}</h4>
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
