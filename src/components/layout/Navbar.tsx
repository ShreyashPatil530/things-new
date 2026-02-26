"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const INK = "#0D0F1C";
const AMBER = "#F5A623";
const WHITE = "#ffffff";
const sora = "Sora, 'Helvetica Neue', Arial, sans-serif";
const dm = "'DM Sans', 'Helvetica Neue', Arial, sans-serif";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/programs", label: "Programs" },
    { href: "/advisory", label: "Advisory" },
    { href: "/impact", label: "Impact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isMobile, setIsMobile] = useState<boolean | null>(null);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 80);
        const onResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onResize);
        onResize();
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onResize);
        };
    }, []);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
    }, [mobileOpen]);

    return (
        <>
            <nav style={{
                position: "fixed", top: 0, left: 0, right: 0, zIndex: 30,
                height: "72px", display: "flex", alignItems: "center",
                padding: "0 40px",
                transition: "background 0.25s ease, backdrop-filter 0.25s ease, box-shadow 0.25s ease",
                background: scrolled ? "rgba(13,15,28,0.97)" : "rgba(13,15,28,0.88)",
                backdropFilter: "blur(16px)",
                boxShadow: scrolled ? "0 1px 0 rgba(255,255,255,0.06)" : "none",
            }}>
                {/* Logo */}
                <Link href="/" style={{ textDecoration: "none", marginRight: "auto" }}>
                    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
                        <span style={{ fontFamily: sora, fontWeight: 700, fontSize: "18px", color: WHITE, letterSpacing: "-0.5px" }}>EVEN</span>
                        <span style={{ fontFamily: dm, fontWeight: 500, fontSize: "11px", color: "rgba(255,255,255,0.55)", letterSpacing: "0.16em", textTransform: "uppercase" }}>ACADEMY</span>
                    </div>
                </Link>

                {/* Desktop nav — hidden until mounted to prevent SSR mismatch */}
                {isMobile === false && (
                    <div style={{ display: "flex", gap: "36px", alignItems: "center" }}>
                        {navLinks.map((link) => {
                            const active = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    style={{
                                        fontFamily: dm, fontWeight: 500, fontSize: "14px",
                                        color: active ? AMBER : "rgba(255,255,255,0.82)",
                                        textDecoration: "none",
                                        position: "relative", padding: "4px 0",
                                        transition: "color 0.2s",
                                    }}
                                >
                                    {link.label}
                                    {active && (
                                        <span style={{
                                            position: "absolute", bottom: "-2px", left: 0,
                                            width: "100%", height: "2px", background: AMBER, borderRadius: "2px",
                                        }} />
                                    )}
                                </Link>
                            );
                        })}
                        <Link
                            href="/contact"
                            style={{
                                display: "inline-flex", alignItems: "center", gap: "6px",
                                background: AMBER, color: INK, fontFamily: dm, fontWeight: 700,
                                fontSize: "14px", padding: "10px 22px", borderRadius: "6px",
                                textDecoration: "none", minHeight: "44px", whiteSpace: "nowrap",
                            }}
                        >
                            Work With Us
                        </Link>
                    </div>
                )}

                {/* Mobile hamburger */}
                {isMobile && (
                    <button
                        onClick={() => setMobileOpen(true)}
                        aria-label="Open menu"
                        style={{
                            background: "none", border: "none", cursor: "pointer",
                            color: WHITE, padding: "10px",
                            minWidth: "44px", minHeight: "44px",
                            display: "flex", alignItems: "center", justifyContent: "center",
                        }}
                    >
                        <Menu size={24} />
                    </button>
                )}
            </nav>

            {/* Mobile drawer overlay */}
            {mobileOpen && (
                <div
                    onClick={() => setMobileOpen(false)}
                    style={{
                        position: "fixed", inset: 0,
                        background: "rgba(0,0,0,0.6)",
                        zIndex: 40, backdropFilter: "blur(2px)",
                    }}
                />
            )}

            {/* Mobile drawer */}
            <div style={{
                position: "fixed", top: 0, right: 0, bottom: 0,
                width: "280px", background: INK, zIndex: 50,
                display: "flex", flexDirection: "column", padding: "24px",
                transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1)",
                transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
            }}>
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "32px" }}>
                    <button
                        onClick={() => setMobileOpen(false)}
                        aria-label="Close menu"
                        style={{
                            background: "none", border: "none", cursor: "pointer",
                            color: WHITE, padding: "10px",
                            minWidth: "44px", minHeight: "44px",
                            display: "flex", alignItems: "center", justifyContent: "center",
                        }}
                    >
                        <X size={24} />
                    </button>
                </div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            style={{
                                fontFamily: sora, fontWeight: 600, fontSize: "22px",
                                color: WHITE, textDecoration: "none",
                                padding: "16px 0", minHeight: "56px",
                                display: "flex", alignItems: "center",
                                borderBottom: "1px solid rgba(255,255,255,0.08)",
                            }}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
                <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    style={{
                        display: "flex", alignItems: "center", justifyContent: "center",
                        background: AMBER, color: INK, fontFamily: dm, fontWeight: 700,
                        fontSize: "15px", padding: "14px", borderRadius: "6px",
                        textDecoration: "none", marginTop: "24px",
                    }}
                >
                    Work With Us
                </Link>
            </div>
        </>
    );
}
