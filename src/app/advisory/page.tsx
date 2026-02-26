import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import CTABanner from "@/components/layout/CTABanner";
import AnimateIn from "@/components/ui/AnimateIn";

export const metadata: Metadata = {
    title: "Advisory Services | Even Academy",
    description:
        "Evidence-based consulting backed by field research and 2,500+ training hours. Gender-inclusive workforce assessments, training design, and women-in-workforce strategy.",
};

const services = [
    {
        title: "Gender Lens Workforce Assessments",
        desc: "We audit your hiring, retention, and workplace practices through a gender lens. Where are women succeeding? Where are they invisible?",
        deliverable: "40-60 page diagnostic with actionable recommendations",
    },
    {
        title: "Mobility Diagnostics",
        desc: "How do your female employees actually get to work? What does commute cost them in time, money, and safety?",
        deliverable: "Mobility assessment + infrastructure recommendations",
    },
    {
        title: "Training Needs Assessment",
        desc: "Which roles could women fill with targeted training? What skills gaps exist?",
        deliverable: "Training roadmap aligned with your hiring pipeline",
    },
    {
        title: "Curriculum Co-Design",
        desc: "We build custom training programs for your workforce needs. You define the job; we design the training—and deliver it.",
        deliverable: "Turnkey training program with placement guarantee",
    },
    {
        title: "Women-in-Workforce Strategy",
        desc: "From recruitment to retention to advancement—we help you move from targets to outcomes.",
        deliverable: "18-24 month implementation roadmap",
    },
];

const research = [
    {
        org: "Asian Development Bank (ADB)",
        year: "2024",
        title: "Her Drive: Women's Inclusion in Bangladesh's EV Value Chain",
        desc: "A comprehensive analysis of women's participation opportunities in the EV value chain, with policy recommendations for inclusive sector development.",
    },
    {
        org: "GIZ",
        year: "2024",
        title: "Urban Women's Livelihoods: Surat & Bhubaneswar",
        desc: "Field research covering urban livelihood mapping, workforce participation barriers, and pathways for women in two growing Indian cities.",
    },
    {
        org: "",
        year: "2023",
        title: "Making Logistics Inclusive: Lodha Case Study",
        desc: "A longitudinal case study of Even Academy's partnership with Lodha Group to place women across warehouse and logistics roles.",
    },
];

const engagements = [
    {
        client: "Lodha Group",
        project: "Gender-inclusive logistics park design",
    },
    {
        client: "Don Bosco Mondo",
        project: "Women in EV training programs",
    },
    {
        client: "GIZ",
        project: "Urban livelihood mapping",
    },
];

export default function AdvisoryPage() {
    return (
        <>
            {/* HERO — DARK */}
            <section style={{ background: "var(--ink)", paddingTop: "152px", paddingBottom: "100px" }}>
                <div className="container" style={{ maxWidth: "800px" }}>
                    <AnimateIn>
                        <span className="eyebrow">ADVISORY SERVICES</span>
                        <h1 style={{
                            fontFamily: "Sora, sans-serif", fontWeight: 800,
                            fontSize: "clamp(36px, 4.5vw, 64px)", color: "#ffffff",
                            lineHeight: 1.1, letterSpacing: "-1.5px", marginBottom: "24px",
                        }}>
                            Advisory Services
                        </h1>
                        <h2 style={{
                            fontFamily: "Sora, sans-serif", fontWeight: 600,
                            fontSize: "clamp(20px, 2.5vw, 30px)", color: "rgba(255,255,255,0.8)",
                            lineHeight: 1.3, marginBottom: "24px", letterSpacing: "-0.5px",
                        }}>
                            We Help Organizations Build Gender-Inclusive Workforces
                        </h2>
                        <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.55)", lineHeight: 1.75 }}>
                            Evidence-based consulting backed by field research and 2,500+ training hours.
                        </p>
                    </AnimateIn>
                </div>
            </section>

            {/* SERVICES */}
            <section className="section-py" style={{ background: "var(--warm-white)" }}>
                <div className="container">
                    <AnimateIn>
                        <div style={{ marginBottom: "56px" }}>
                            <span className="eyebrow">WHAT WE OFFER</span>
                            <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: "var(--ink)", letterSpacing: "-1px" }}>
                                What We Offer
                            </h2>
                        </div>
                    </AnimateIn>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
                        {services.slice(0, 3).map((s, i) => (
                            <AnimateIn key={i} delay={i * 100}>
                                <div className="card-program" style={{ height: "100%" }}>
                                    <h4 style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "20px", color: "var(--ink)", marginBottom: "12px", lineHeight: 1.3 }}>{s.title}</h4>
                                    <p style={{ color: "var(--slate)", lineHeight: 1.7, marginBottom: "20px", fontSize: "15px" }}>{s.desc}</p>
                                    <div>
                                        <p style={{ fontSize: "11px", color: "var(--amber)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600, marginBottom: "6px" }}>DELIVERABLE:</p>
                                        <p style={{ fontSize: "14px", color: "var(--ink)", lineHeight: 1.5 }}>{s.deliverable}</p>
                                    </div>
                                    <Link href="/contact?interest=Commissioning+research%2Fadvisory" style={{ color: "var(--amber)", fontWeight: 600, fontSize: "14px", display: "flex", alignItems: "center", gap: "6px", marginTop: "20px", textDecoration: "none" }}>
                                        Get Started <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px", marginTop: "24px", maxWidth: "66%", margin: "24px auto 0" }}>
                        {services.slice(3).map((s, i) => (
                            <AnimateIn key={i} delay={(i + 3) * 100}>
                                <div className="card-program" style={{ height: "100%" }}>
                                    <h4 style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "20px", color: "var(--ink)", marginBottom: "12px", lineHeight: 1.3 }}>{s.title}</h4>
                                    <p style={{ color: "var(--slate)", lineHeight: 1.7, marginBottom: "20px", fontSize: "15px" }}>{s.desc}</p>
                                    <div>
                                        <p style={{ fontSize: "11px", color: "var(--amber)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600, marginBottom: "6px" }}>DELIVERABLE:</p>
                                        <p style={{ fontSize: "14px", color: "var(--ink)", lineHeight: 1.5 }}>{s.deliverable}</p>
                                    </div>
                                    <Link href="/contact?interest=Commissioning+research%2Fadvisory" style={{ color: "var(--amber)", fontWeight: 600, fontSize: "14px", display: "flex", alignItems: "center", gap: "6px", marginTop: "20px", textDecoration: "none" }}>
                                        Get Started <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                    <div style={{ textAlign: "center", marginTop: "48px" }}>
                        <Link href="/contact?interest=Commissioning+research%2Fadvisory" className="btn-primary">
                            Request a Consultation <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* RESEARCH */}
            <section id="research" className="section-py" style={{ background: "var(--ink)" }}>
                <div className="container">
                    <AnimateIn>
                        <div style={{ marginBottom: "24px" }}>
                            <span className="eyebrow">RESEARCH & PUBLICATIONS</span>
                            <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: "#ffffff", letterSpacing: "-1px" }}>
                                Our Research
                            </h2>
                            <div style={{ maxWidth: "700px", marginTop: "20px" }}>
                                <p style={{ fontSize: "15px", color: "var(--slate)", lineHeight: 1.7, marginBottom: "8px", fontWeight: 600 }}>What We Study:</p>
                                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "6px" }}>
                                    {[
                                        "Gendered barriers to mobility and workforce participation",
                                        "Women's experiences in male-dominated sectors (logistics, EV, tech)",
                                        "What makes training programs actually work",
                                        "Economic impact of women's workforce participation",
                                    ].map((item, i) => (
                                        <li key={i} style={{ fontSize: "15px", color: "var(--slate)", lineHeight: 1.6, display: "flex", gap: "10px", alignItems: "flex-start" }}>
                                            <span style={{ color: "var(--amber)", fontWeight: 700, flexShrink: 0 }}>—</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </AnimateIn>

                    <div style={{ marginTop: "32px", marginBottom: "20px" }}>
                        <AnimateIn>
                            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "20px", color: "#ffffff" }}>Publications</p>
                        </AnimateIn>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
                        {research.map((r, i) => (
                            <AnimateIn key={i} delay={i * 100}>
                                <div style={{ background: "var(--overlay)", borderRadius: "12px", padding: "28px", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }}>
                                    <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "16px", flexWrap: "wrap" }}>
                                        {r.org && (
                                            <span style={{ background: "var(--surface)", color: "var(--ink)", fontSize: "11px", fontFamily: "DM Sans, sans-serif", fontWeight: 600, padding: "4px 12px", borderRadius: "999px" }}>{r.org}</span>
                                        )}
                                        <span style={{ fontSize: "13px", color: "var(--slate)" }}>{r.year}</span>
                                    </div>
                                    <h4 style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "17px", color: "#ffffff", lineHeight: 1.4, marginBottom: "12px" }}>{r.title}</h4>
                                    <p style={{ fontSize: "14px", color: "var(--slate)", lineHeight: 1.7, marginBottom: "20px" }}>{r.desc}</p>
                                    <a href="#" className="btn-ghost" style={{ padding: "8px 20px", fontSize: "13px" }}>
                                        <Download size={14} /> Download PDF
                                    </a>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* RECENT ENGAGEMENTS */}
            <section className="section-py" style={{ background: "var(--surface)" }}>
                <div className="container">
                    <AnimateIn>
                        <div style={{ marginBottom: "48px" }}>
                            <span className="eyebrow">RECENT WORK</span>
                            <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: "var(--ink)", letterSpacing: "-1px" }}>
                                Recent Engagements
                            </h2>
                        </div>
                    </AnimateIn>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
                        {engagements.map((e, i) => (
                            <AnimateIn key={i} delay={i * 100}>
                                <div className="card-program">
                                    <h4 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "22px", color: "var(--ink)", marginBottom: "12px" }}>{e.client}</h4>
                                    <p style={{ fontSize: "14px", color: "var(--slate)", lineHeight: 1.7 }}>{e.project}</p>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                    <div style={{ textAlign: "center", marginTop: "48px" }}>
                        <a href="#research" className="btn-primary">
                            Download Our Research <ArrowRight size={16} />
                        </a>
                    </div>
                </div>
            </section>

            <CTABanner />
        </>
    );
}
