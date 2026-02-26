"use client";
import { useState, useEffect } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";

const interestOptions = [
    "Hiring our graduates",
    "Partnering on a program",
    "Commissioning research/advisory",
    "Funding opportunities",
    "General inquiry",
];

export default function ContactForm() {
    const searchParams = useSearchParams();
    const [form, setForm] = useState({ name: "", email: "", organization: "", interest: "", message: "" });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    useEffect(() => {
        const interest = searchParams.get("interest");
        if (interest) setForm(f => ({ ...f, interest: decodeURIComponent(interest) }));
    }, [searchParams]);

    const validate = () => {
        const e: Record<string, string> = {};
        if (!form.name.trim()) e.name = "Name is required";
        if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email is required";
        if (!form.interest) e.interest = "Please select an interest";
        if (!form.message.trim() || form.message.trim().length < 20) e.message = "Message must be at least 20 characters";
        return e;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }
        setErrors({});
        setStatus("loading");
        try {
            const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
            if (res.ok) {
                setStatus("success");
                setForm({ name: "", email: "", organization: "", interest: "", message: "" });
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
        setTimeout(() => setStatus("idle"), 8000);
    };

    return (
        <form onSubmit={handleSubmit} noValidate>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                <div>
                    <label htmlFor="contact-name" className="form-label">Full Name *</label>
                    <input id="contact-name" type="text" className={`form-input ${errors.name ? "error" : ""}`} placeholder="Your full name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} aria-describedby={errors.name ? "name-error" : undefined} />
                    {errors.name && <p id="name-error" className="form-error">{errors.name}</p>}
                </div>
                <div>
                    <label htmlFor="contact-email" className="form-label">Email Address *</label>
                    <input id="contact-email" type="email" className={`form-input ${errors.email ? "error" : ""}`} placeholder="you@company.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} aria-describedby={errors.email ? "email-error" : undefined} />
                    {errors.email && <p id="email-error" className="form-error">{errors.email}</p>}
                </div>
            </div>
            <div style={{ marginBottom: "16px" }}>
                <label htmlFor="contact-org" className="form-label">Organization <span style={{ color: "var(--slate)", fontWeight: 400 }}>(optional)</span></label>
                <input id="contact-org" type="text" className="form-input" placeholder="Your organization name" value={form.organization} onChange={e => setForm(f => ({ ...f, organization: e.target.value }))} />
            </div>
            <div style={{ marginBottom: "16px" }}>
                <label htmlFor="contact-interest" className="form-label">I&apos;m interested in *</label>
                <select id="contact-interest" className={`form-input ${errors.interest ? "error" : ""}`} value={form.interest} onChange={e => setForm(f => ({ ...f, interest: e.target.value }))} aria-describedby={errors.interest ? "interest-error" : undefined}>
                    <option value="">Select an option</option>
                    {interestOptions.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
                {errors.interest && <p id="interest-error" className="form-error">{errors.interest}</p>}
            </div>
            <div style={{ marginBottom: "24px" }}>
                <label htmlFor="contact-message" className="form-label">Message *</label>
                <textarea id="contact-message" className={`form-input ${errors.message ? "error" : ""}`} rows={5} placeholder="Tell us about your inquiry, organization, and what you're hoping to achieve together..." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} aria-describedby={errors.message ? "message-error" : undefined} />
                {errors.message && <p id="message-error" className="form-error">{errors.message}</p>}
            </div>

            {status === "success" && (
                <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "16px", background: "rgba(34,197,94,0.1)", borderRadius: "8px", border: "1px solid rgba(34,197,94,0.3)", marginBottom: "16px" }}>
                    <CheckCircle size={20} style={{ color: "#22c55e", flexShrink: 0 }} />
                    <p style={{ color: "#166534", fontWeight: 500 }}>Thank you! We&apos;ll respond within 48 hours.</p>
                </div>
            )}
            {status === "error" && (
                <div style={{ display: "flex", gap: "12px", alignItems: "center", padding: "16px", background: "rgba(239,68,68,0.1)", borderRadius: "8px", border: "1px solid rgba(239,68,68,0.3)", marginBottom: "16px" }}>
                    <AlertCircle size={20} style={{ color: "#ef4444", flexShrink: 0 }} />
                    <p style={{ color: "#991b1b", fontWeight: 500 }}>Something went wrong. Please try again or email us directly.</p>
                </div>
            )}

            <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary"
                style={{ width: "100%", justifyContent: "center", opacity: status === "loading" ? 0.7 : 1 }}
            >
                {status === "loading" ? (
                    <><div className="spinner" style={{ borderTopColor: "var(--ink)" }} /> Sending...</>
                ) : (
                    <><Send size={16} /> Send Message</>
                )}
            </button>
            <p style={{ fontSize: "12px", color: "var(--slate)", marginTop: "12px", textAlign: "center" }}>
                Protected by reCAPTCHA. We never share your information.
            </p>
        </form>
    );
}
