"use client";
import Link from "next/link";
import { CheckCircle, ArrowRight, Bike, Package, Zap, Brain, Shield, MessageSquare, DollarSign, Scale } from "lucide-react";
import CTABanner from "@/components/layout/CTABanner";
import AnimateIn from "@/components/ui/AnimateIn";
import CountUp from "@/components/ui/CountUp";

const programsData = [
    {
        id: "mobility",
        num: "PROGRAM 01",
        icon: <Bike size={28} />,
        title: "Mobility Training & Women Mobility Centers",
        challenge: "Women hold less than 1% of professional driving licenses in India. They're excluded from delivery, field sales, and logistics roles—not because they can't ride, but because no one teaches them.",
        whatWeDo: "Establish Women Mobility Centers in industrial zones and peri-urban areas. We teach two-wheeler riding, three-wheeler EV operation, road safety, navigation, and street confidence.",
        curriculum: [
            "Riding fundamentals (balance, control, defensive driving)",
            "Road rules and signage",
            "GPS navigation and route planning",
            "Vehicle basics (fuel, tire pressure, minor troubleshooting)",
            "Confidence building (riding in traffic, handling harassment)",
            "Licensing support",
        ],
        duration: "4-6 weeks (12 hours/week)",
        audience: "Women seeking logistics, delivery, field sales, or EV mobility roles",
        roles: "Last-mile delivery, EV fleets, field operations",
        outcomes: [
            "95% of graduates achieve riding proficiency",
            "60% obtain driving licenses within 3 months",
            "Primary jobs: last-mile delivery, EV fleets, field operations",
        ],
        stats: [
            { value: 95, suffix: "%", label: "Achieve Riding Proficiency" },
            { value: 60, suffix: "%", label: "Get Driving License (3 mo)" },
            { value: 72, suffix: "%", label: "Overall Placement Rate" },
        ],
        ctaPrimary: { label: "Enroll Now", href: "/contact?interest=Enrolling+in+a+program" },
        ctaSecondary: { label: "Partner as Hiring Company", href: "/contact?interest=Hiring+our+graduates" },
        bg: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85",
    },
    {
        id: "platform",
        num: "PROGRAM 02",
        icon: <Package size={28} />,
        title: "Platform Economy Skills",
        challenge: "E-commerce and quick commerce are India's fastest-growing job creators. But warehouses and dark stores remain 85-90% male due to location barriers, perception, and lack of targeted training.",
        whatWeDo: "Train women for operational roles in platform-driven logistics. Co-designed with companies like Flipkart, Amazon, Zepto, Blinkit.",
        curriculum: [
            "Warehouse SOPs (picking, packing, sorting)",
            "Inventory management systems",
            "Barcode scanning and order fulfillment",
            "Workplace safety (lifting techniques, PPE usage)",
            "Digital workflow tools (apps, tablets, handheld scanners)",
            "Quality control and accuracy standards",
            "Productivity expectations and performance metrics",
        ],
        duration: "6-8 weeks (15 hours/week)",
        audience: "Women with basic literacy seeking stable platform economy employment",
        roles: "Dark store associate, picking/packing operator, warehouse support, inventory assistant",
        outcomes: [
            "80% placement rate with hiring partners",
            "Average starting salary: ₹12,000-15,000/month",
            "70% retention at 6 months (vs. 50% industry average)",
        ],
        stats: [
            { value: 80, suffix: "%", label: "Placement Rate" },
            { value: 70, suffix: "%", label: "Retention at 6 Months" },
            { value: 12, suffix: "k-15k", prefix: "₹", label: "Starting Salary/mo" },
        ],
        ctaPrimary: { label: "View Curriculum", href: "/contact?interest=Enrolling+in+a+program" },
        ctaSecondary: { label: "Hire Our Graduates", href: "/contact?interest=Hiring+our+graduates" },
        bg: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=85",
    },
    {
        id: "ev",
        num: "PROGRAM 03",
        icon: <Zap size={28} />,
        title: "EV & Green Energy",
        challenge: "India aims for 30% EV adoption by 2030. The sector needs 1 million+ workers. Yet women comprise less than 1% of automotive manufacturing and <2% of EV service roles.",
        whatWeDo: "Partner with EV manufacturers (Ola Electric, Ather, Hero Electric) to train women for assembly lines, service centers, and charging infrastructure operations.",
        curriculum: [
            "EV components (battery, motor, controller)",
            "Assembly line operations (wiring, brake systems, quality checks)",
            "Battery safety and handling",
            "Quality assurance protocols",
            "Vehicle diagnostics basics & charging systems",
            "Preventive maintenance and service protocols",
            "Solar panel basics and energy efficiency principles",
        ],
        duration: "8-12 weeks (20 hours/week)",
        audience: "Women with 10th-12th standard education seeking technical careers",
        roles: "EV assembly operator, service assistant, charging station attendant, battery technician",
        outcomes: [
            "75% placement rate",
            "Average starting salary: ₹12,000-18,000/month",
            "85% report increased technical confidence",
        ],
        stats: [
            { value: 75, suffix: "%", label: "Placement Rate" },
            { value: 85, suffix: "%", label: "Report Increased Confidence" },
            { value: 18, suffix: "k", prefix: "₹", label: "Max Starting Salary/mo" },
        ],
        ctaPrimary: { label: "Partner as EV Employer", href: "/contact?interest=Hiring+our+graduates" },
        ctaSecondary: { label: "Fund This Program", href: "/contact?interest=Funding+opportunities" },
        bg: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=85",
    },
    {
        id: "ai",
        num: "PROGRAM 04",
        icon: <Brain size={28} />,
        title: "AI & Digital Tech",
        challenge: "AI is reshaping work faster than anyone predicted. Entry-level roles now require digital fluency women often lack—not due to aptitude, but access. New 'AI-adjacent' jobs are emerging: data labeling, content moderation, digital customer support.",
        whatWeDo: "Identify women-accessible AI and digital roles. Train in digital basics, AI literacy, and tech-enabled work skills.",
        curriculum: [
            "Digital literacy fundamentals (email, cloud storage, video calls)",
            "AI basics (what it is, how it's used, ethical considerations)",
            "Workplace software (Google Workspace, MS Office basics)",
            "Mobile productivity apps",
            "Online safety and digital privacy",
            "AI-assisted tools (ChatGPT for work tasks, simple automation)",
            "Customer service platforms",
            "Basic data entry and verification",
        ],
        duration: "6-8 weeks (12 hours/week)",
        audience: "Women with smartphone familiarity seeking digital-first jobs",
        roles: "Digital customer service, data labeling/verification, content moderation, AI-assisted admin, remote work",
        outcomes: [
            "65% placement rate (pilot phase, scaling in 2025)",
            "Average starting salary: ₹10,000-15,000/month",
            "90% report increased digital confidence",
            "40% secure remote/hybrid work",
        ],
        stats: [
            { value: 65, suffix: "%", label: "Placement Rate (Pilot)" },
            { value: 90, suffix: "%", label: "Report Digital Confidence" },
            { value: 40, suffix: "%", label: "Secure Remote/Hybrid Work" },
        ],
        ctaPrimary: { label: "Explore Partnerships", href: "/contact?interest=Partnering+on+a+program" },
        ctaSecondary: { label: "Enroll Your Team", href: "/contact?interest=Enrolling+in+a+program" },
        bg: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=85",
    },
];

const crossCutting = [
    {
        icon: <Shield size={22} />,
        title: "Workplace Safety",
        desc: "Sexual harassment awareness, reporting mechanisms, self-defense basics, rights and protections under law.",
    },
    {
        icon: <MessageSquare size={22} />,
        title: "Professional Communication",
        desc: "Workplace etiquette, email basics, handling conflicts, asking for help, speaking up.",
    },
    {
        icon: <DollarSign size={22} />,
        title: "Financial Literacy",
        desc: "Understanding payslips, opening bank accounts, avoiding predatory loans, basic budgeting.",
    },
    {
        icon: <Scale size={22} />,
        title: "Know Your Rights",
        desc: "Minimum wage, working hours, maternity benefits, grievance redressal, where to get help.",
    },
];

export default function ProgramsPage() {
    return (
        <>
            {/* HERO */}
            <section style={{ background: "var(--ink)", paddingTop: "152px", paddingBottom: "80px", textAlign: "center" }}>
                <div className="container">
                    <AnimateIn>
                        <span className="eyebrow">OUR PROGRAMS</span>
                        <h1 style={{
                            fontFamily: "Sora, sans-serif", fontWeight: 800,
                            fontSize: "clamp(44px, 5vw, 72px)", color: "#ffffff",
                            lineHeight: 1.05, letterSpacing: "-2px", marginBottom: "20px",
                        }}>
                            Our Training Programs
                        </h1>
                        <p style={{ fontSize: "20px", color: "rgba(255,255,255,0.65)", maxWidth: "600px", margin: "0 auto 40px" }}>
                            We prepare women for India&apos;s fastest-growing sectors through four verticals.
                        </p>
                    </AnimateIn>

                    {/* Tab nav */}
                    <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap", padding: "16px 0" }}>
                        {[
                            { id: "mobility", label: "Mobility" },
                            { id: "platform", label: "Platform Economy" },
                            { id: "ev", label: "EV & Green Energy" },
                            { id: "ai", label: "AI & Digital Tech" },
                        ].map((tab) => (
                            <a
                                key={tab.id}
                                href={`#${tab.id}`}
                                className="program-tab-link"
                                style={{
                                    padding: "10px 24px",
                                    borderRadius: "999px",
                                    border: "1.5px solid rgba(245,166,35,0.4)",
                                    color: "rgba(255,255,255,0.7)",
                                    fontSize: "14px",
                                    fontWeight: 500,
                                    textDecoration: "none",
                                    transition: "all 0.2s",
                                    fontFamily: "DM Sans, sans-serif",
                                }}
                            >
                                {tab.label}
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROGRAMS */}
            {programsData.map((program, idx) => (
                <section
                    key={program.id}
                    id={program.id}
                    className="section-py"
                    style={{ background: idx % 2 === 0 ? "var(--warm-white)" : "var(--surface)" }}
                >
                    <div className="container">
                        <AnimateIn>
                            <span className="eyebrow">{program.num}</span>
                            <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: "var(--ink)", letterSpacing: "-1px", marginBottom: "16px" }}>
                                {program.title}
                            </h2>
                        </AnimateIn>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "start", marginTop: "40px" }}>
                            <div>
                                <AnimateIn delay={100}>
                                    <div style={{ marginBottom: "32px" }}>
                                        <div style={{ borderLeft: "3px solid var(--amber)", paddingLeft: "20px", marginBottom: "24px" }}>
                                            <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "20px", color: "var(--ink)", marginBottom: "12px" }}>The Challenge</h3>
                                            <p style={{ color: "var(--slate)", lineHeight: 1.75 }}>{program.challenge}</p>
                                        </div>
                                        <div style={{ marginBottom: "24px" }}>
                                            <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "20px", color: "var(--ink)", marginBottom: "12px" }}>What We Do</h3>
                                            <p style={{ color: "var(--slate)", lineHeight: 1.75 }}>{program.whatWeDo}</p>
                                        </div>
                                    </div>

                                    {/* Info box */}
                                    <div style={{ background: "var(--ink)", borderRadius: "12px", padding: "24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", border: "1px solid rgba(245,166,35,0.2)", marginBottom: "24px" }}>
                                        {[
                                            { label: "Duration", value: program.duration },
                                            { label: "For", value: program.audience },
                                            { label: "Jobs", value: program.roles },
                                        ].map((item, i) => (
                                            <div key={i} style={{ gridColumn: i === 2 ? "1 / -1" : undefined }}>
                                                <p style={{ fontSize: "11px", color: "var(--amber)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600, marginBottom: "6px" }}>{item.label}</p>
                                                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.8)", lineHeight: 1.5 }}>{item.value}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Outcomes */}
                                    <div style={{ marginBottom: "24px" }}>
                                        <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "20px", color: "var(--ink)", marginBottom: "16px" }}>Outcomes</h3>
                                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                                            {program.outcomes.map((o, i) => (
                                                <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                                                    <CheckCircle size={16} style={{ color: "var(--amber)", flexShrink: 0, marginTop: "3px" }} />
                                                    <span style={{ fontSize: "15px", color: "var(--slate)", lineHeight: 1.6 }}>{o}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Stat numbers */}
                                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", marginTop: "24px" }}>
                                        {program.stats.map((s, i) => (
                                            <div key={i} style={{ textAlign: "center" }}>
                                                <div style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: "36px", color: "var(--amber)", lineHeight: 1 }}>
                                                    <CountUp end={s.value} prefix={s.prefix || ""} suffix={s.suffix} />
                                                </div>
                                                <p style={{ fontSize: "12px", color: "var(--slate)", marginTop: "6px" }}>{s.label}</p>
                                            </div>
                                        ))}
                                    </div>

                                    <div style={{ display: "flex", gap: "16px", marginTop: "32px", flexWrap: "wrap" }}>
                                        <Link href={program.ctaPrimary.href} className="btn-primary">
                                            {program.ctaPrimary.label} <ArrowRight size={16} />
                                        </Link>
                                        <Link href={program.ctaSecondary.href} className="btn-ghost">
                                            {program.ctaSecondary.label}
                                        </Link>
                                    </div>
                                </AnimateIn>
                            </div>

                            <div>
                                <AnimateIn delay={200} from="right">
                                    {/* Curriculum */}
                                    <div style={{ marginBottom: "32px" }}>
                                        <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "20px", color: "var(--ink)", marginBottom: "20px" }}>Curriculum</h3>
                                        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                            {program.curriculum.map((item, i) => (
                                                <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                                                    <CheckCircle size={18} style={{ color: "var(--amber)", flexShrink: 0, marginTop: "2px" }} />
                                                    <span style={{ color: "var(--slate)", lineHeight: 1.6 }}>{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div style={{ borderRadius: "12px", overflow: "hidden", height: "280px", position: "relative" }}>
                                        <div style={{ position: "absolute", inset: 0, background: `url('${program.bg}') center/cover no-repeat` }} />
                                        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,15,28,0.6) 0%, transparent 50%)" }} />
                                    </div>
                                </AnimateIn>
                            </div>
                        </div>
                    </div>
                </section>
            ))}

            {/* CROSS-CUTTING MODULES */}
            <section className="section-py" style={{ background: "var(--surface)" }}>
                <div className="container">
                    <AnimateIn>
                        <div style={{ textAlign: "center", marginBottom: "48px" }}>
                            <span className="eyebrow">EVERY PROGRAM INCLUDES</span>
                            <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: "var(--ink)", letterSpacing: "-1px" }}>
                                Included in Every Program
                            </h2>
                        </div>
                    </AnimateIn>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }}>
                        {crossCutting.map((c, i) => (
                            <AnimateIn key={i} delay={i * 80}>
                                <div className="card-program">
                                    <div className="icon-circle">{c.icon}</div>
                                    <h4 style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "18px", color: "var(--ink)", marginBottom: "10px" }}>{c.title}</h4>
                                    <p style={{ color: "var(--slate)", fontSize: "15px", lineHeight: 1.7 }}>{c.desc}</p>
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
