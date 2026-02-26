import Link from "next/link";

interface CTABannerProps {
    show?: boolean;
}

export default function CTABanner({ show = true }: CTABannerProps) {
    if (!show) return null;
    return (
        <section className="cta-banner">
            <div className="container" style={{ textAlign: "center" }}>
                <h2 style={{
                    fontFamily: "Sora, sans-serif",
                    fontWeight: 700,
                    fontSize: "clamp(32px, 4vw, 48px)",
                    color: "#ffffff",
                    lineHeight: 1.15,
                    marginBottom: "20px",
                    letterSpacing: "-1px",
                }}>
                    Ready to build a gender-inclusive workforce?
                </h2>
                <p style={{ fontSize: "18px", color: "var(--slate)", marginBottom: "40px", maxWidth: "560px", margin: "0 auto 40px" }}>
                    Partner with Even Academy to train, place, and retain women in India&apos;s fastest-growing sectors.
                </p>
                <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
                    <Link href="/contact" className="btn-primary">
                        Partner With Us
                    </Link>
                    <Link href="/advisory#research" className="btn-ghost-white">
                        View Our Research
                    </Link>
                </div>
            </div>
        </section>
    );
}
