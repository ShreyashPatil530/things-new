import Link from "next/link";

export default function NotFound() {
    return (
        <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--ink)", textAlign: "center", padding: "48px" }}>
            <div>
                <div style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: "140px", lineHeight: 1, color: "rgba(245,166,35,0.15)", marginBottom: "-30px" }}>404</div>
                <h1 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "48px", color: "#ffffff", marginBottom: "20px" }}>Page not found</h1>
                <p style={{ color: "var(--slate)", fontSize: "18px", marginBottom: "40px", maxWidth: "480px" }}>
                    We trained hard but couldn&apos;t find this page. Let&apos;s get you back on track.
                </p>
                <Link href="/" className="btn-primary">Return to Home</Link>
            </div>
        </section>
    );
}
