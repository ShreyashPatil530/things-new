"use client";
import Link from "next/link";
import { Linkedin, Twitter, Instagram, Mail } from "lucide-react";

const footerLinks = {
    about: [
        { label: "About Us", href: "/about" },
        { label: "Our Programs", href: "/programs" },
        { label: "Advisory", href: "/advisory" },
        { label: "Impact", href: "/impact" },
    ],
    programs: [
        { label: "Mobility Training", href: "/programs#mobility" },
        { label: "Platform Economy Skills", href: "/programs#platform" },
        { label: "EV & Green Energy", href: "/programs#ev" },
        { label: "AI & Digital Tech", href: "/programs#ai" },
    ],
};

export default function Footer() {
    return (
        <footer style={{ background: "var(--ink)", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="container" style={{ paddingTop: "80px", paddingBottom: "48px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "48px" }}>

                    {/* Brand */}
                    <div>
                        <div style={{ marginBottom: "16px" }}>
                            <div style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "20px", color: "#ffffff" }}>EVEN</div>
                            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "10px", color: "rgba(255,255,255,0.45)", letterSpacing: "0.18em", textTransform: "uppercase" }}>ACADEMY</div>
                        </div>
                        <p style={{ fontSize: "14px", color: "var(--slate)", lineHeight: 1.7, maxWidth: "220px", marginBottom: "24px" }}>
                            Mobilizing Women for the Future of Work
                        </p>
                        <div style={{ display: "flex", gap: "12px" }}>
                            {[
                                { icon: <Linkedin size={17} />, label: "LinkedIn", href: "#" },
                                { icon: <Twitter size={17} />, label: "Twitter", href: "#" },
                                { icon: <Instagram size={17} />, label: "Instagram", href: "#" },
                            ].map((s) => (
                                <a key={s.label} href={s.href} aria-label={`${s.label} profile`}
                                    style={{ color: "var(--slate)", display: "flex", alignItems: "center", justifyContent: "center", width: "38px", height: "38px", transition: "color 0.2s, transform 0.2s" }}
                                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "var(--amber)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "var(--slate)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* About */}
                    <div>
                        <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "13px", color: "#ffffff", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "0.08em" }}>About</p>
                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                            {footerLinks.about.map((l) => (
                                <Link key={l.href} href={l.href}
                                    style={{ color: "var(--slate)", fontSize: "14px", textDecoration: "none", transition: "color 0.2s" }}
                                    onMouseEnter={e => (e.currentTarget.style.color = "var(--amber)")}
                                    onMouseLeave={e => (e.currentTarget.style.color = "var(--slate)")}
                                >
                                    {l.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Programs */}
                    <div>
                        <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "13px", color: "#ffffff", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Programs</p>
                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                            {footerLinks.programs.map((l) => (
                                <Link key={l.href} href={l.href}
                                    style={{ color: "var(--slate)", fontSize: "14px", textDecoration: "none", transition: "color 0.2s" }}
                                    onMouseEnter={e => (e.currentTarget.style.color = "var(--amber)")}
                                    onMouseLeave={e => (e.currentTarget.style.color = "var(--slate)")}
                                >
                                    {l.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Connect */}
                    <div>
                        <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "13px", color: "#ffffff", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Connect</p>
                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                            <Link href="/contact"
                                style={{ color: "var(--slate)", fontSize: "14px", textDecoration: "none", transition: "color 0.2s" }}
                                onMouseEnter={e => (e.currentTarget.style.color = "var(--amber)")}
                                onMouseLeave={e => (e.currentTarget.style.color = "var(--slate)")}
                            >Contact Us</Link>
                            {[
                                { email: "info@evenacademy.in" },
                                { email: "press@evenacademy.in" },
                            ].map((item) => (
                                <a key={item.email} href={`mailto:${item.email}`}
                                    style={{ color: "var(--slate)", fontSize: "14px", textDecoration: "none", display: "flex", alignItems: "center", gap: "8px", transition: "color 0.2s" }}
                                    onMouseEnter={e => (e.currentTarget.style.color = "var(--amber)")}
                                    onMouseLeave={e => (e.currentTarget.style.color = "var(--slate)")}
                                >
                                    <Mail size={13} /> {item.email}
                                </a>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "24px 0" }}>
                <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "space-between", alignItems: "center" }}>
                    <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif" }}>
                        © 2025 Even Academy. All rights reserved.
                    </p>
                    <div style={{ display: "flex", gap: "24px" }}>
                        {[
                            { label: "Privacy Policy", href: "/privacy" },
                            { label: "Terms of Use", href: "/terms" },
                        ].map((l) => (
                            <Link key={l.href} href={l.href}
                                style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", textDecoration: "none", transition: "color 0.2s" }}
                                onMouseEnter={e => (e.currentTarget.style.color = "var(--amber)")}
                                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
                            >
                                {l.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
