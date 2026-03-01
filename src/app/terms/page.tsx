import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Terms of Use | Even Academy",
    description: "Even Academy terms of use — guidelines for using evenacademy.in.",
};

const INK = "#0D0F1C";
const AMBER = "#F5A623";
const SLATE = "#6B7280";
const WARM = "#F9F7F4";
const sora = "Sora, 'Helvetica Neue', Arial, sans-serif";
const dm = "'DM Sans', 'Helvetica Neue', Arial, sans-serif";

export default function TermsPage() {
    return (
        <section style={{ background: WARM, paddingTop: "152px", paddingBottom: "96px" }}>
            <div style={{ maxWidth: "780px", margin: "0 auto", padding: "0 48px" }}>
                <span style={{ fontFamily: dm, fontWeight: 600, fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", color: AMBER, display: "block", marginBottom: "12px" }}>LEGAL</span>
                <h1 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 4vw, 48px)", color: INK, marginBottom: "8px" }}>Terms of Use</h1>
                <p style={{ fontFamily: dm, fontSize: "14px", color: SLATE, marginBottom: "40px" }}>Last updated: March 2025</p>
                {[
                    { h: "Acceptance", body: "By using evenacademy.in, you agree to these terms. If you do not agree, please do not use the site." },
                    { h: "Content Ownership", body: "All content on this website — text, images, research, and data — is the intellectual property of Even Academy unless otherwise attributed. You may not reproduce or redistribute content without written permission." },
                    { h: "Permitted Use", body: "This site is provided for informational purposes. You may share links to our pages. Citation of our research with attribution is permitted." },
                    { h: "Liability Limitation", body: "Even Academy makes no warranties as to the accuracy or completeness of website content. We are not liable for any loss arising from your use of this site." },
                    { h: "External Links", body: "Links to third-party sites are provided for convenience. Even Academy does not endorse or take responsibility for their content." },
                    { h: "Changes", body: "These terms may be updated from time to time. Continued use of the site constitutes acceptance of any updates." },
                ].map((s) => (
                    <div key={s.h} style={{ marginBottom: "32px" }}>
                        <h2 style={{ fontFamily: sora, fontWeight: 600, fontSize: "20px", color: INK, marginBottom: "10px" }}>{s.h}</h2>
                        <p style={{ fontFamily: dm, fontSize: "16px", color: SLATE, lineHeight: 1.8 }}>{s.body}</p>
                    </div>
                ))}
                <Link href="/" style={{ color: AMBER, fontFamily: dm, fontWeight: 700, fontSize: "14px" }}>← Back to Home</Link>
            </div>
        </section>
    );
}
