import type { Metadata } from "next";
import Link from "next/link";
import { Bike, Package, Zap, Brain, ArrowRight, CheckCircle, Users, Building2 } from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import AnimateIn from "@/components/ui/AnimateIn";

export const metadata: Metadata = {
  title: "Even Academy | Women's Workforce Training India",
  description:
    "Even Academy trains women in mobility, future skills, and workplace readiness—creating pathways into India's fastest-growing sectors. 2,500+ trained. 72% placement rate.",
};

/* ─── DATA ──────────────────────────────────────────── */

const heroStats = [
  { value: 2500, suffix: "+", label: "Women Trained" },
  { value: 1800, suffix: "+", label: "Work Transitions" },
  { value: 10, suffix: "+", label: "Cities" },
  { value: 40, suffix: "+", label: "Partners" },
];

const whatWeDo = [
  {
    icon: <Bike size={28} strokeWidth={1.5} />,
    title: "Mobility",
    text: "Building confidence and independence through two-wheeler and three-wheeler training at Women Mobility Centers across India.",
  },
  {
    icon: <Package size={28} strokeWidth={1.5} />,
    title: "Gig Work",
    text: "Preparing women for platform economy roles in warehouses, dark stores, and hyperlocal logistics.",
  },
  {
    icon: <Zap size={28} strokeWidth={1.5} />,
    title: "Green Energy & AI",
    text: "Training women for EV manufacturing, green energy sectors, and AI-enabled digital work.",
  },
];

const problemStats = [
  { stat: "<5%", text: "Women in Transport Jobs" },
  { stat: "<1%", text: "Professional Driving Licenses Held by Women" },
  { stat: "72%", text: "Of Our Graduates Get Hired Within 6 Months" },
];

const problems = [
  { bold: "Mobility:", rest: " 87% of women report harassment on public transport." },
  { bold: "Skills:", rest: " Technical training programs rarely target women." },
  { bold: "Workplace:", rest: " Safety concerns and lack of support systems." },
];

const programs = [
  {
    icon: <Bike size={20} strokeWidth={1.5} />,
    num: "01",
    title: "Mobility Training",
    desc: "Two-wheelers, three-wheelers, road safety, navigation, and street confidence through Women Mobility Centers.",
    href: "/programs#mobility",
  },
  {
    icon: <Package size={20} strokeWidth={1.5} />,
    num: "02",
    title: "Platform Economy Skills",
    desc: "Warehouse operations, picking/packing, inventory management, and digital workflow tools.",
    href: "/programs#platform",
  },
  {
    icon: <Zap size={20} strokeWidth={1.5} />,
    num: "03",
    title: "EV & Green Energy",
    desc: "EV assembly, service center operations, charging systems, and solar energy basics.",
    href: "/programs#ev",
  },
  {
    icon: <Brain size={20} strokeWidth={1.5} />,
    num: "04",
    title: "AI & Digital Tech",
    desc: "Digital literacy, AI tools, workplace software, and remote work readiness.",
    href: "/programs#ai",
  },
];

const impactStats = [
  { value: 2500, suffix: "+", label: "Women Trained" },
  { value: 1800, suffix: "+", label: "Work Transitions" },
  { value: 10, suffix: "+", label: "Cities" },
  { value: 40, suffix: "+", label: "Partners" },
];

const employerFeatures = [
  "Pre-screened, trained candidates",
  "Guaranteed interview pipeline",
  "6-month post-placement support",
];

const funderFeatures = [
  "Evidence-based outcomes model",
  "Field research & publications",
  "Co-design advisory available",
];

const partners = ["Lodha Group", "GIZ India", "Ola Electric", "Zepto", "Flipkart"];

/* ─── STYLES (inline — no CSS variable dependency) ──── */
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

export default function Home() {
  return (
    <>
      {/* ═══════════════════════════════ HERO ═══════════════════════════════ */}
      <section style={{ background: INK, paddingTop: "100px", position: "relative", overflow: "hidden" }}>
        {/* amber glow */}
        <div style={{
          position: "absolute", top: 0, right: 0, width: "600px", height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245,166,35,0.07) 0%, transparent 65%)",
          pointerEvents: "none",
        }} />

        {/* grid */}
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 460px", gap: "56px", alignItems: "center", paddingTop: "40px", paddingBottom: "56px" }}>

            {/* LEFT — copy */}
            <AnimateIn>
              <p style={{ fontFamily: dm, fontWeight: 600, fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", color: AMBER, marginBottom: "16px" }}>
                EVEN ACADEMY
              </p>
              <h1 style={{ fontFamily: sora, fontWeight: 800, fontSize: "clamp(38px, 4.5vw, 62px)", color: WHITE, lineHeight: 1.06, letterSpacing: "-2px", marginBottom: "20px" }}>
                Mobilizing Women<br />
                for the Future<br />
                <span style={{ color: AMBER }}>of Work.</span>
              </h1>
              <p style={{ fontFamily: dm, fontSize: "17px", color: "rgba(255,255,255,0.62)", lineHeight: 1.75, marginBottom: "32px", maxWidth: "460px" }}>
                We train women in mobility, future skills, and workplace readiness—creating pathways into India&apos;s fastest-growing sectors.
              </p>
              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                <Link href="/programs" style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  background: AMBER, color: INK, fontFamily: dm, fontWeight: 700,
                  fontSize: "15px", padding: "13px 28px", borderRadius: "6px",
                  textDecoration: "none", minHeight: "48px",
                }}>
                  Our Programs <ArrowRight size={16} />
                </Link>
                <Link href="/impact" style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  background: "transparent", color: WHITE, fontFamily: dm, fontWeight: 600,
                  fontSize: "15px", padding: "13px 28px", borderRadius: "6px",
                  textDecoration: "none", border: `1.5px solid rgba(255,255,255,0.35)`,
                  minHeight: "48px",
                }}>
                  See Our Impact
                </Link>
              </div>
              {/* Partner logos */}
              <div style={{ display: "flex", gap: "20px", marginTop: "36px", flexWrap: "wrap", alignItems: "center" }}>
                <span style={{ fontFamily: dm, fontWeight: 600, fontSize: "11px", color: "rgba(255,255,255,0.25)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Partners:
                </span>
                {partners.map((p) => (
                  <span key={p} style={{ fontFamily: dm, fontSize: "12px", color: "rgba(255,255,255,0.32)", fontWeight: 500 }}>{p}</span>
                ))}
              </div>
            </AnimateIn>

            {/* RIGHT — visual card */}
            <AnimateIn delay={140} from="right">
              <div style={{ position: "relative", paddingBottom: "28px" }}>

                {/* Main image / visual */}
                <div style={{
                  borderRadius: "20px", overflow: "hidden",
                  height: "440px", position: "relative",
                  background: OVERLAY,
                  boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
                }}>
                  {/* Your photo — just drop hero.jpg in public/images/ */}
                  <div style={{
                    position: "absolute", inset: 0,
                    backgroundImage: "url('/images/hero.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center top",
                    backgroundRepeat: "no-repeat",
                  }} />

                  {/* Fallback visual (shows when hero.jpg not yet added) */}
                  <div style={{
                    position: "absolute", inset: 0,
                    display: "grid", gridTemplateColumns: "1fr 1fr",
                    gridTemplateRows: "1fr 1fr", gap: "3px",
                    background: "#141624",
                  }}>
                    {[
                      { icon: "🛵", label: "Mobility Training", bg: "rgba(245,166,35,0.12)" },
                      { icon: "📦", label: "Platform Economy", bg: "rgba(245,166,35,0.07)" },
                      { icon: "⚡", label: "EV & Green Energy", bg: "rgba(245,166,35,0.07)" },
                      { icon: "🤖", label: "AI & Digital Skills", bg: "rgba(245,166,35,0.12)" },
                    ].map((tile, i) => (
                      <div key={i} style={{
                        background: tile.bg,
                        display: "flex", flexDirection: "column",
                        alignItems: "center", justifyContent: "center", gap: "10px",
                        borderRadius: i === 0 ? "18px 2px 2px 2px" :
                          i === 1 ? "2px 18px 2px 2px" :
                            i === 2 ? "2px 2px 2px 18px" :
                              "2px 2px 18px 2px",
                      }}>
                        <span style={{ fontSize: "32px" }}>{tile.icon}</span>
                        <span style={{ fontFamily: dm, fontSize: "11px", fontWeight: 600, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.1em", textAlign: "center", padding: "0 12px" }}>{tile.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Dark overlay — softens both the photo and fallback */}
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(160deg, rgba(13,15,28,0.4) 0%, rgba(13,15,28,0.1) 60%, transparent 100%)",
                  }} />

                  {/* Top label */}
                  <div style={{
                    position: "absolute", top: "20px", left: "20px",
                    background: "rgba(13,15,28,0.7)", backdropFilter: "blur(8px)",
                    borderRadius: "8px", padding: "8px 14px",
                    display: "flex", alignItems: "center", gap: "8px",
                  }}>
                    <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#22c55e" }} />
                    <span style={{ fontFamily: dm, fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>Training Live Across India</span>
                  </div>
                </div>

                {/* Floating pip — 72% */}
                <div style={{
                  position: "absolute", bottom: "0px", left: "-16px",
                  background: AMBER, borderRadius: "14px", padding: "18px 24px",
                  boxShadow: "0 12px 40px rgba(245,166,35,0.4)",
                }}>
                  <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "32px", color: INK, lineHeight: 1 }}>72%</div>
                  <div style={{ fontFamily: dm, fontWeight: 600, fontSize: "11px", color: "rgba(13,15,28,0.65)", marginTop: "4px" }}>Placement Rate</div>
                </div>

                {/* Floating pip — 2500+ */}
                <div style={{
                  position: "absolute", top: "24px", right: "-16px",
                  background: OVERLAY, border: "1px solid rgba(245,166,35,0.25)",
                  borderRadius: "14px", padding: "16px 20px",
                  boxShadow: "0 12px 40px rgba(0,0,0,0.4)",
                }}>
                  <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "26px", color: AMBER, lineHeight: 1 }}>2,500+</div>
                  <div style={{ fontFamily: dm, fontWeight: 500, fontSize: "11px", color: "rgba(255,255,255,0.5)", marginTop: "4px" }}>Women Trained</div>
                </div>
              </div>
            </AnimateIn>

          </div>
        </div>

        {/* Stats bar */}
        <div style={{ borderTop: `1px solid rgba(255,255,255,0.08)`, background: "rgba(255,255,255,0.03)" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
              {heroStats.map((s, i) => (
                <div key={i} style={{
                  padding: "28px 16px", textAlign: "center",
                  borderRight: i < 3 ? `1px solid rgba(255,255,255,0.07)` : "none",
                }}>
                  <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "38px", color: AMBER, lineHeight: 1 }}>
                    <CountUp end={s.value} suffix={s.suffix} />
                  </div>
                  <p style={{ fontFamily: dm, fontSize: "13px", color: "rgba(255,255,255,0.48)", marginTop: "6px", fontWeight: 500 }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ WHAT WE DO ══════════════════════════════ */}
      <section style={{ background: SURF, padding: "80px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          <AnimateIn>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <p style={{ fontFamily: dm, fontWeight: 600, fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: AMBER, marginBottom: "14px" }}>WHAT WE DO</p>
              <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 42px)", color: INK, letterSpacing: "-1px", lineHeight: 1.2 }}>
                Three Pillars of Change
              </h2>
            </div>
          </AnimateIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {whatWeDo.map((card, i) => (
              <AnimateIn key={i} delay={i * 90}>
                <div style={{
                  background: WARM, border: `1px solid ${MIST}`, borderRadius: "14px",
                  padding: "36px 28px", textAlign: "center",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.04)",
                }}>
                  <div style={{
                    width: "68px", height: "68px", borderRadius: "50%",
                    background: "rgba(245,166,35,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: AMBER, margin: "0 auto 20px",
                  }}>
                    {card.icon}
                  </div>
                  <h3 style={{ fontFamily: sora, fontWeight: 700, fontSize: "20px", color: INK, marginBottom: "12px" }}>
                    {card.title}
                  </h3>
                  <p style={{ fontFamily: dm, fontSize: "15px", color: SLATE, lineHeight: 1.75 }}>
                    {card.text}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ THE PROBLEM ══════════════════════════════ */}
      <section style={{ background: WARM, padding: "80px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          <AnimateIn>
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <p style={{ fontFamily: dm, fontWeight: 600, fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: AMBER, marginBottom: "14px" }}>THE PROBLEM</p>
              <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px", lineHeight: 1.15, marginBottom: "20px" }}>
                Why This Matters
              </h2>
            </div>
          </AnimateIn>
          <AnimateIn delay={80}>
            <div style={{ maxWidth: "780px", margin: "0 auto 48px", textAlign: "center" }}>
              <p style={{ fontFamily: dm, fontSize: "17px", color: SLATE, lineHeight: 1.8, marginBottom: "20px" }}>
                Women hold fewer than 5% of transport jobs in India. They&apos;re largely absent from EV manufacturing, tech-enabled logistics, and digital economy roles.
              </p>
              <p style={{ fontFamily: dm, fontSize: "17px", color: INK, fontWeight: 600, marginBottom: "16px" }}>
                The barriers aren&apos;t capability—they&apos;re access:
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "center" }}>
                {problems.map((p, i) => (
                  <p key={i} style={{ fontFamily: dm, fontSize: "16px", color: SLATE, lineHeight: 1.6 }}>
                    <strong style={{ color: INK }}>{p.bold}</strong>{p.rest}
                  </p>
                ))}
              </div>
              <p style={{ fontFamily: dm, fontSize: "17px", fontWeight: 700, color: INK, marginTop: "24px" }}>
                We address all three barriers at once.
              </p>
            </div>
          </AnimateIn>
          {/* 3‑col stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {problemStats.map((s, i) => (
              <AnimateIn key={i} delay={i * 90}>
                <div style={{
                  background: WHITE, borderRadius: "14px", padding: "36px 24px",
                  textAlign: "center",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 4px 20px rgba(0,0,0,0.05)",
                  border: `1px solid ${MIST}`,
                }}>
                  <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "56px", color: AMBER, lineHeight: 1, marginBottom: "14px" }}>
                    {s.stat}
                  </div>
                  <p style={{ fontFamily: dm, fontSize: "15px", color: INK, fontWeight: 600, lineHeight: 1.4 }}>{s.text}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ OUR PROGRAMS ═════════════════════════════ */}
      <section style={{ background: INK, padding: "80px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          <AnimateIn>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "48px", flexWrap: "wrap", gap: "16px" }}>
              <div>
                <p style={{ fontFamily: dm, fontWeight: 600, fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: AMBER, marginBottom: "10px" }}>OUR PROGRAMS</p>
                <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: WHITE, letterSpacing: "-1px" }}>
                  Our Programs
                </h2>
              </div>
              <Link href="/programs" style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                background: "transparent", color: WHITE, fontFamily: dm, fontWeight: 600,
                fontSize: "14px", padding: "11px 22px", borderRadius: "6px",
                textDecoration: "none", border: `1.5px solid rgba(255,255,255,0.3)`,
                flexShrink: 0,
              }}>
                View All Programs <ArrowRight size={14} />
              </Link>
            </div>
          </AnimateIn>

          {/* 2×2 program grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "32px" }}>
            {programs.map((p, i) => (
              <AnimateIn key={i} delay={i * 70}>
                <Link href={p.href} style={{ textDecoration: "none", display: "block", height: "100%" }}>
                  <div style={{
                    background: OVERLAY, borderRadius: "14px", padding: "32px",
                    border: `1px solid rgba(245,166,35,0.12)`, height: "100%",
                    display: "flex", flexDirection: "column",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "16px" }}>
                      <div style={{
                        width: "44px", height: "44px", borderRadius: "10px",
                        background: "rgba(245,166,35,0.12)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: AMBER, flexShrink: 0,
                      }}>{p.icon}</div>
                      <span style={{ fontFamily: dm, fontWeight: 700, fontSize: "10px", color: AMBER, textTransform: "uppercase", letterSpacing: "0.14em" }}>
                        PROGRAM {p.num}
                      </span>
                    </div>
                    <h4 style={{ fontFamily: sora, fontWeight: 700, fontSize: "19px", color: WHITE, marginBottom: "10px", lineHeight: 1.3 }}>
                      {p.title}
                    </h4>
                    <p style={{ fontFamily: dm, fontSize: "14px", color: "rgba(255,255,255,0.52)", lineHeight: 1.72, marginBottom: "20px", flex: 1 }}>
                      {p.desc}
                    </p>
                    <span style={{ fontFamily: dm, color: AMBER, fontWeight: 700, fontSize: "13px", display: "flex", alignItems: "center", gap: "5px" }}>
                      Learn More <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: "center" }}>
            <Link href="/programs" style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: AMBER, color: INK, fontFamily: dm, fontWeight: 700,
              fontSize: "15px", padding: "13px 28px", borderRadius: "6px",
              textDecoration: "none", minHeight: "48px",
            }}>
              View All Programs <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════ IMPACT SNAPSHOT ═══════════════════════════ */}
      <section style={{ background: INK, borderTop: `1px solid rgba(255,255,255,0.07)`, padding: "80px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          <AnimateIn>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "48px", flexWrap: "wrap", gap: "16px" }}>
              <div>
                <p style={{ fontFamily: dm, fontWeight: 600, fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: AMBER, marginBottom: "10px" }}>OUR IMPACT</p>
                <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: WHITE, letterSpacing: "-1px" }}>
                  Our Impact
                </h2>
              </div>
              <Link href="/impact" style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                background: "transparent", color: WHITE, fontFamily: dm, fontWeight: 600,
                fontSize: "14px", padding: "11px 22px", borderRadius: "6px",
                textDecoration: "none", border: `1.5px solid rgba(255,255,255,0.3)`,
                flexShrink: 0,
              }}>
                See Our Impact <ArrowRight size={14} />
              </Link>
            </div>
          </AnimateIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
            {impactStats.map((s, i) => (
              <AnimateIn key={i} delay={i * 70}>
                <div style={{
                  background: OVERLAY,
                  borderRadius: "12px",
                  padding: "28px 20px",
                  textAlign: "center",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderTop: `3px solid ${AMBER}`,
                }}>
                  <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "44px", color: AMBER, lineHeight: 1, marginBottom: "10px" }}>
                    <CountUp end={s.value} suffix={s.suffix} />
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

      {/* ═══════════════════════════ WORK WITH US ═════════════════════════════ */}
      <section style={{ background: WARM, padding: "80px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          <AnimateIn>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <p style={{ fontFamily: dm, fontWeight: 600, fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: AMBER, marginBottom: "14px" }}>PARTNERSHIPS</p>
              <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px" }}>
                Work With Us
              </h2>
            </div>
          </AnimateIn>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>

            {/* For Organizations — dark */}
            <AnimateIn>
              <div style={{
                background: INK, borderRadius: "16px", padding: "40px",
                display: "flex", flexDirection: "column", height: "100%",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(245,166,35,0.12)", display: "flex", alignItems: "center", justifyContent: "center", color: AMBER, flexShrink: 0 }}>
                    <Building2 size={20} strokeWidth={1.5} />
                  </div>
                  <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "11px", letterSpacing: "0.13em", textTransform: "uppercase", color: AMBER }}>FOR ORGANIZATIONS</p>
                </div>
                <h3 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(20px, 2.4vw, 27px)", color: WHITE, marginBottom: "14px", lineHeight: 1.25 }}>
                  Build gender-inclusive workforce strategies.
                </h3>
                <p style={{ fontFamily: dm, fontSize: "15px", color: "rgba(255,255,255,0.55)", lineHeight: 1.78, marginBottom: "24px", flex: 1 }}>
                  We help companies, governments, and NGOs build gender-inclusive workforce strategies.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px" }}>
                  {employerFeatures.map((f) => (
                    <div key={f} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      <CheckCircle size={15} style={{ color: AMBER, flexShrink: 0 }} />
                      <span style={{ fontFamily: dm, fontSize: "14px", color: "rgba(255,255,255,0.65)" }}>{f}</span>
                    </div>
                  ))}
                </div>
                <Link href="/advisory" style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  background: AMBER, color: INK, fontFamily: dm, fontWeight: 700,
                  fontSize: "14px", padding: "12px 24px", borderRadius: "6px",
                  textDecoration: "none", alignSelf: "flex-start",
                }}>
                  Learn More <ArrowRight size={14} />
                </Link>
              </div>
            </AnimateIn>

            {/* For Funders — light */}
            <AnimateIn delay={140}>
              <div style={{
                background: SURF, border: `1px solid ${MIST}`, borderRadius: "16px", padding: "40px",
                display: "flex", flexDirection: "column", height: "100%",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(245,166,35,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: AMBER, flexShrink: 0 }}>
                    <Users size={20} strokeWidth={1.5} />
                  </div>
                  <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "11px", letterSpacing: "0.13em", textTransform: "uppercase", color: AMBER }}>FOR FUNDERS</p>
                </div>
                <h3 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(20px, 2.4vw, 27px)", color: INK, marginBottom: "14px", lineHeight: 1.25 }}>
                  Invest in proven, measurable outcomes.
                </h3>
                <p style={{ fontFamily: dm, fontSize: "15px", color: SLATE, lineHeight: 1.78, marginBottom: "24px", flex: 1 }}>
                  Our programs combine proven training models with rigorous impact measurement.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px" }}>
                  {funderFeatures.map((f) => (
                    <div key={f} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      <CheckCircle size={15} style={{ color: AMBER, flexShrink: 0 }} />
                      <span style={{ fontFamily: dm, fontSize: "14px", color: SLATE }}>{f}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <Link href="/advisory#research" style={{
                    display: "inline-flex", alignItems: "center", gap: "8px",
                    background: AMBER, color: INK, fontFamily: dm, fontWeight: 700,
                    fontSize: "14px", padding: "12px 24px", borderRadius: "6px",
                    textDecoration: "none",
                  }}>
                    View Research <ArrowRight size={14} />
                  </Link>
                  <Link href="/contact?interest=Funding+opportunities" style={{
                    display: "inline-flex", alignItems: "center", gap: "8px",
                    background: "transparent", color: AMBER, fontFamily: dm, fontWeight: 700,
                    fontSize: "14px", padding: "12px 24px", borderRadius: "6px",
                    textDecoration: "none", border: `1.5px solid ${AMBER}`,
                  }}>
                    Partner With Us
                  </Link>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  );
}
