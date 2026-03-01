import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Page Not Found | Even Academy",
    description: "The page you're looking for doesn't exist.",
};

const INK = "#0D0F1C";
const AMBER = "#F5A623";
const sora = "Sora, 'Helvetica Neue', Arial, sans-serif";
const dm = "'DM Sans', 'Helvetica Neue', Arial, sans-serif";

export default function NotFound() {
    return (
        <section style={{ background: INK, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "48px" }}>
            <div style={{ textAlign: "center", maxWidth: "480px" }}>
                <div style={{ fontFamily: sora, fontWeight: 800, fontSize: "120px", color: AMBER, lineHeight: 1, marginBottom: "24px" }}>404</div>
                <h1 style={{ fontFamily: sora, fontWeight: 700, fontSize: "32px", color: "#ffffff", marginBottom: "16px" }}>Page not found</h1>
                <p style={{ fontFamily: dm, fontSize: "17px", color: "rgba(255,255,255,0.55)", lineHeight: 1.7, marginBottom: "36px" }}>
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>
                <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: AMBER, color: INK, fontFamily: dm, fontWeight: 700, fontSize: "15px", padding: "13px 28px", borderRadius: "6px", textDecoration: "none" }}>
                    ← Back to Home
                </Link>
            </div>
        </section>
    );
}
