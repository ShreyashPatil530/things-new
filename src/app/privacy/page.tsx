import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Privacy Policy | Even Academy",
    description: "Even Academy privacy policy — learn what data we collect and how we use it.",
};

const INK = "#0D0F1C";
const AMBER = "#F5A623";
const SLATE = "#6B7280";
const WARM = "#F9F7F4";
const sora = "Sora, 'Helvetica Neue', Arial, sans-serif";
const dm = "'DM Sans', 'Helvetica Neue', Arial, sans-serif";

export default function PrivacyPage() {
    return (
        <section style={{ background: WARM, paddingTop: "152px", paddingBottom: "96px" }}>
            <div style={{ maxWidth: "780px", margin: "0 auto", padding: "0 48px" }}>
                <span style={{ fontFamily: dm, fontWeight: 600, fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", color: AMBER, display: "block", marginBottom: "12px" }}>LEGAL</span>
                <h1 style={{ fontFamily: sora, fontWeight: 700, fontSize: "clamp(28px, 4vw, 48px)", color: INK, marginBottom: "8px" }}>Privacy Policy</h1>
                <p style={{ fontFamily: dm, fontSize: "14px", color: SLATE, marginBottom: "40px" }}>Last updated: March 2025</p>
                {[
                    { h: "Data We Collect", body: "When you submit our contact form, we collect your name, email address, organization, and message content. We do not use tracking cookies or advertising pixels." },
                    { h: "How We Use Your Data", body: "Your information is used solely to respond to your inquiry. We do not sell, share, or trade your data with third parties." },
                    { h: "Data Retention", body: "Contact form submissions are retained for 12 months and then permanently deleted, unless an active business relationship is established." },
                    { h: "Third-Party Services", body: "We use Vercel for hosting (EU Standard Contractual Clauses apply) and may use Resend or SendGrid for email delivery. These services process data only as necessary for delivery." },
                    { h: "Your Rights", body: "You may request deletion of your data at any time by emailing info@evenacademy.in. We will respond within 30 days." },
                    { h: "Contact", body: "For any privacy-related questions, contact us at info@evenacademy.in." },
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
