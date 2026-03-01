import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
    return (
        <section className="cta-banner">
            <div className="container" style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
                <span className="eyebrow" style={{ justifyContent: "center", display: "block" }}>GET INVOLVED</span>
                <h2 style={{
                    fontFamily: "Sora, sans-serif", fontWeight: 700,
                    fontSize: "clamp(28px, 4vw, 48px)",
                    color: "#ffffff", lineHeight: 1.15,
                    letterSpacing: "-1px", marginBottom: "16px",
                }}>
                    Ready to build a gender-inclusive workforce?
                </h2>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "18px", color: "var(--slate)", marginBottom: "40px" }}>
                    Partner with us to change what work looks like in India.
                </p>
                <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
                    <Link href="/contact" className="btn-primary">
                        Partner With Us <ArrowRight size={16} />
                    </Link>
                    <Link href="/advisory#research" className="btn-ghost-white">
                        View Our Research
                    </Link>
                </div>
            </div>
        </section>
    );
}
