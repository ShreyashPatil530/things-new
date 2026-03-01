import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bike, Package, Zap, Brain, CheckCircle, Building2, Users } from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import AnimateIn from "@/components/ui/AnimateIn";

export const metadata: Metadata = {
  title: "Women's Workforce Accelerator India | Even Academy",
  description:
    "Even Academy trains Indian women for mobility, EV manufacturing, and platform economy roles. 2,500+ trained, 72% placement rate. Accelerating gender parity.",
  alternates: {
    canonical: "/",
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

/* ── DATA ────────────────────────────────────────────────── */

const whatWeDo = [
  {
    icon: "🚲",
    title: "Mobility",
    text: "Building confidence and independence through two-wheeler and three-wheeler training at Women Mobility Centers across India.",
  },
  {
    icon: "📦",
    title: "Gig Work",
    text: "Preparing women for platform economy roles in warehouses, dark stores, and hyperlocal logistics.",
  },
  {
    icon: "⚡",
    title: "Green Energy & AI",
    text: "Training women for EV manufacturing, green energy sectors, and AI-enabled digital work.",
  },
];

const problemStats = [
  { value: "<5%", label: "Women in Transport Jobs" },
  { value: "<1%", label: "Professional Driving Licenses Held by Women" },
  { value: "72%", label: "Of Our Graduates Get Hired Within 6 Months" },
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

/* ── PAGE ────────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      {/* ══════════════════════════════════════════════════
          SECTION 1 — HERO
      ══════════════════════════════════════════════════ */}
      <section style={{
        background: INK,
        paddingTop: "80px",
        position: "relative",
        overflow: "hidden",
        minHeight: "96vh",
        display: "flex",
        flexDirection: "column",
      }}>
        {/* Ambient glows */}
        <div style={{ position: "absolute", top: 0, right: 0, width: "700px", height: "700px", borderRadius: "50%", background: "radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: 0, left: "30%", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(245,166,35,0.04) 0%, transparent 65%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px", flex: 1, display: "flex", alignItems: "center", width: "100%" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "72px", alignItems: "center", paddingTop: "48px", paddingBottom: "64px", width: "100%" }}>

            {/* LEFT — copy */}
            <AnimateIn>
              <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "12px", letterSpacing: "0.14em", textTransform: "uppercase", color: AMBER, marginBottom: "18px" }}>
                EVEN ACADEMY
              </p>
              <h1 style={{ fontFamily: sora, fontWeight: 800, fontSize: "clamp(38px, 5vw, 68px)", color: WHITE, lineHeight: 1.05, letterSpacing: "-2px", marginBottom: "20px" }}>
                Mobilizing Women<br />
                for the Future<br />
                <span style={{ color: AMBER }}>of Work.</span>
              </h1>
              <p style={{ fontFamily: dm, fontSize: "18px", color: "rgba(255,255,255,0.65)", lineHeight: 1.8, marginBottom: "36px", maxWidth: "520px" }}>
                We train women in mobility, future skills, and workplace readiness — creating pathways into India&apos;s fastest-growing sectors.
              </p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <Link href="/programs" className="btn-primary">
                  Our Programs <ArrowRight size={16} />
                </Link>
                <Link href="/impact" className="btn-ghost-white">
                  See Our Impact
                </Link>
              </div>
            </AnimateIn>

            {/* RIGHT — hero visual */}
            <AnimateIn delay={150} from="right">
              <div style={{ position: "relative" }}>
                {/* Main card — 2×2 photo collage */}
                <div style={{ borderRadius: "20px", overflow: "hidden", height: "460px", position: "relative", background: OVERLAY, boxShadow: "0 24px 80px rgba(0,0,0,0.5)" }}>
                  <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: "3px", background: "#0a0c18" }}>
                    {[
                      { src: "/images/training-mobility.jpg", label: "Mobility Training", id: "mobility" },
                      { src: "/images/training-logistics.jpg", label: "Platform Economy", id: "platform" },
                      { src: "/images/training-selfdefense.jpg", label: "EV & Green Energy", id: "ev" },
                      { src: "/images/training-softskills.jpg", label: "AI & Digital Tech", id: "ai" },
                    ].map((tile, i) => (
                      <Link key={i} href={`/programs#${tile.id}`} style={{ position: "relative", overflow: "hidden", cursor: "pointer" }}>
                        <div
                          role="img"
                          aria-label={tile.label}
                          style={{ position: "absolute", inset: 0, backgroundImage: `url('${tile.src}')`, backgroundSize: "cover", backgroundPosition: "center" }}
                        />
                        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,15,28,0.7) 0%, transparent 60%)" }} />
                        <span style={{ position: "absolute", bottom: "12px", left: "12px", fontFamily: dm, fontSize: "10px", fontWeight: 700, color: WHITE, textTransform: "uppercase", letterSpacing: "0.12em" }}>{tile.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </AnimateIn>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 2 — WHAT WE DO (3 Cards)
      ══════════════════════════════════════════════════ */}
      <section style={{ background: SURF, padding: "96px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          <AnimateIn>
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>WHAT WE DO</span>
              <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px", lineHeight: 1.2 }}>
                Three Barriers. One Solution.
              </h2>
            </div>
          </AnimateIn>
          <div className="grid-3">
            {whatWeDo.map((card, i) => (
              <AnimateIn key={i} delay={i * 90}>
                <div className="card-program" style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "42px", marginBottom: "20px", lineHeight: 1 }}>{card.icon}</div>
                  <h3 style={{ fontFamily: sora, fontWeight: 600, fontSize: "22px", color: INK, marginBottom: "12px" }}>{card.title}</h3>
                  <p style={{ fontFamily: dm, fontSize: "16px", color: SLATE, lineHeight: 1.75 }}>{card.text}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 3 — THE PROBLEM / WHY THIS MATTERS
      ══════════════════════════════════════════════════ */}
      <section style={{ background: INK, padding: "96px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>

            {/* Left — text */}
            <AnimateIn>
              <span className="eyebrow">THE PROBLEM</span>
              <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 48px)", color: WHITE, letterSpacing: "-1px", lineHeight: 1.15, marginBottom: "24px" }}>
                Why This Matters
              </h2>
              <p style={{ fontFamily: dm, fontSize: "17px", color: SLATE, lineHeight: 1.8, marginBottom: "20px" }}>
                Women hold fewer than 5% of transport jobs in India. They&apos;re largely absent from EV manufacturing, tech-enabled logistics, and digital economy roles.
              </p>
              <p style={{ fontFamily: dm, fontSize: "16px", color: "rgba(255,255,255,0.7)", lineHeight: 1.7, marginBottom: "8px" }}>
                The barriers aren&apos;t capability — they&apos;re access:
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 28px", display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  { label: "Mobility:", text: "87% of women report harassment on public transport" },
                  { label: "Skills:", text: "Technical training programs rarely target women" },
                  { label: "Workplace:", text: "Safety concerns and lack of support systems" },
                ].map((item, i) => (
                  <li key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <CheckCircle size={17} style={{ color: AMBER, flexShrink: 0, marginTop: "3px" }} />
                    <span style={{ fontFamily: dm, fontSize: "15px", color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>
                      <strong style={{ color: AMBER }}>{item.label}</strong> {item.text}
                    </span>
                  </li>
                ))}
              </ul>
              <p style={{ fontFamily: dm, fontWeight: 700, fontSize: "17px", color: AMBER }}>
                We address all three barriers at once.
              </p>
            </AnimateIn>

            {/* Right — 3 stat cards */}
            <AnimateIn delay={120} from="right">
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {problemStats.map((item, i) => (
                  <div key={i} style={{ background: OVERLAY, border: "1px solid rgba(245,166,35,0.15)", borderRadius: "14px", padding: "28px 32px", display: "flex", alignItems: "center", gap: "24px" }}>
                    <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "clamp(36px, 4vw, 52px)", color: AMBER, lineHeight: 1, flexShrink: 0, minWidth: "96px" }}>{item.value}</div>
                    <p style={{ fontFamily: dm, fontSize: "15px", color: SLATE, lineHeight: 1.6 }}>{item.label}</p>
                  </div>
                ))}
              </div>
            </AnimateIn>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 4 — OUR PROGRAMS (4 cards, 4-col grid)
      ══════════════════════════════════════════════════ */}
      <section style={{ background: WARM, padding: "96px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          <AnimateIn>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "48px", flexWrap: "wrap", gap: "16px" }}>
              <div>
                <span className="eyebrow">OUR PROGRAMS</span>
                <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px" }}>Our Programs</h2>
              </div>
              <Link href="/programs" className="btn-ghost-amber">
                View All <ArrowRight size={15} />
              </Link>
            </div>
          </AnimateIn>

          {/* 4-card grid */}
          <div className="grid-4">
            {programs.map((p, i) => (
              <AnimateIn key={i} delay={i * 80}>
                <Link href={p.href} style={{ textDecoration: "none", display: "block", height: "100%" }}>
                  <div className="card-program" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                      <div style={{ width: "40px", height: "40px", borderRadius: "8px", background: "rgba(245,166,35,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: AMBER, flexShrink: 0 }}>{p.icon}</div>
                      <span style={{ fontFamily: dm, fontWeight: 700, fontSize: "10px", color: AMBER, textTransform: "uppercase", letterSpacing: "0.14em" }}>PROGRAM {p.num}</span>
                    </div>
                    <h3 style={{ fontFamily: sora, fontWeight: 600, fontSize: "18px", color: INK, marginBottom: "10px", lineHeight: 1.3 }}>{p.title}</h3>
                    <p style={{ fontFamily: dm, fontSize: "14px", color: SLATE, lineHeight: 1.75, flex: 1, marginBottom: "20px" }}>{p.desc}</p>
                    <span style={{ fontFamily: dm, color: AMBER, fontWeight: 700, fontSize: "13px", display: "flex", alignItems: "center", gap: "5px" }}>
                      Learn More <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link href="/programs" className="btn-primary">View All Programs <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 5 — IMPACT SNAPSHOT (4 Stats)
      ══════════════════════════════════════════════════ */}
      <section style={{ background: INK, padding: "96px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          <AnimateIn>
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>OUR IMPACT</span>
              <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: WHITE, letterSpacing: "-1px" }}>Our Impact</h2>
            </div>
          </AnimateIn>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
            {impactStats.map((s, i) => (
              <AnimateIn key={i} delay={i * 70}>
                <div style={{ background: OVERLAY, borderRadius: "16px", padding: "36px 24px", textAlign: "center", border: "1px solid rgba(255,255,255,0.06)", borderTop: `3px solid ${AMBER}` }}>
                  <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "clamp(40px, 4vw, 60px)", color: AMBER, lineHeight: 1, marginBottom: "12px" }}>
                    <CountUp end={s.value} suffix={s.suffix} />
                  </div>
                  <p style={{ fontFamily: dm, fontSize: "14px", color: "rgba(255,255,255,0.55)", fontWeight: 500 }}>{s.label}</p>
                </div>
              </AnimateIn>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <Link href="/impact" className="btn-ghost-white">See Our Impact <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 6 — PARTNER WITH US
      ══════════════════════════════════════════════════ */}
      <section style={{ background: WARM, padding: "96px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px" }}>
          <AnimateIn>
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>PARTNERSHIPS</span>
              <h2 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 3.5vw, 44px)", color: INK, letterSpacing: "-1px" }}>Work With Us</h2>
            </div>
          </AnimateIn>

          <div className="grid-2">
            {/* For Organizations */}
            <AnimateIn>
              <div style={{ background: INK, borderRadius: "16px", padding: "48px", display: "flex", flexDirection: "column", height: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                  <div style={{ width: "42px", height: "42px", borderRadius: "8px", background: "rgba(245,166,35,0.12)", display: "flex", alignItems: "center", justifyContent: "center", color: AMBER, flexShrink: 0 }}>
                    <Building2 size={20} strokeWidth={1.5} />
                  </div>
                  <span className="eyebrow" style={{ marginBottom: 0 }}>FOR ORGANIZATIONS</span>
                </div>
                <h3 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(20px, 2.5vw, 28px)", color: WHITE, marginBottom: "14px", lineHeight: 1.25 }}>
                  Build a gender-inclusive workforce.
                </h3>
                <p style={{ fontFamily: dm, fontSize: "15px", color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: "24px", flex: 1 }}>
                  We help companies, governments, and NGOs build gender-inclusive workforce strategies through training, placement, and advisory.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "32px" }}>
                  {employerFeatures.map((f) => (
                    <div key={f} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      <CheckCircle size={15} style={{ color: AMBER, flexShrink: 0 }} />
                      <span style={{ fontFamily: dm, fontSize: "14px", color: "rgba(255,255,255,0.65)" }}>{f}</span>
                    </div>
                  ))}
                </div>
                <Link href="/advisory" className="btn-primary" style={{ alignSelf: "flex-start" }}>
                  Learn More <ArrowRight size={15} />
                </Link>
              </div>
            </AnimateIn>

            {/* For Funders */}
            <AnimateIn delay={150}>
              <div style={{ background: SURF, border: `1px solid ${MIST}`, borderRadius: "16px", padding: "48px", display: "flex", flexDirection: "column", height: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                  <div style={{ width: "42px", height: "42px", borderRadius: "8px", background: "rgba(245,166,35,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: AMBER, flexShrink: 0 }}>
                    <Users size={20} strokeWidth={1.5} />
                  </div>
                  <span className="eyebrow" style={{ marginBottom: 0 }}>FOR FUNDERS</span>
                </div>
                <h3 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(20px, 2.5vw, 28px)", color: INK, marginBottom: "14px", lineHeight: 1.25 }}>
                  Invest in proven, measurable outcomes.
                </h3>
                <p style={{ fontFamily: dm, fontSize: "15px", color: SLATE, lineHeight: 1.8, marginBottom: "24px", flex: 1 }}>
                  Our programs combine proven training models with rigorous impact measurement across placement, income growth, and retention.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "32px" }}>
                  {funderFeatures.map((f) => (
                    <div key={f} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      <CheckCircle size={15} style={{ color: AMBER, flexShrink: 0 }} />
                      <span style={{ fontFamily: dm, fontSize: "14px", color: SLATE }}>{f}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <Link href="/advisory#research" className="btn-primary">View Research <ArrowRight size={15} /></Link>
                  <Link href="/contact?interest=Funding+opportunities" className="btn-ghost-amber">Partner With Us</Link>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  );
}
