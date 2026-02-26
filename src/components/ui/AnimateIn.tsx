"use client";
import { useEffect, useRef, useState, ReactNode } from "react";

interface AnimateInProps {
    children: ReactNode;
    delay?: number;
    className?: string;
    style?: React.CSSProperties;
    from?: "bottom" | "left" | "right";
}

export default function AnimateIn({
    children,
    delay = 0,
    className = "",
    style = {},
    from = "bottom",
}: AnimateInProps) {
    // Start as "not mounted" — no JS, no hidden content (SSR-safe)
    const [mounted, setMounted] = useState(false);
    const [visible, setVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setMounted(true); // now CSS transition class kicks in
    }, []);

    useEffect(() => {
        if (!mounted) return;
        const el = ref.current;
        if (!el) return;

        // Small rAF delay so getBoundingClientRect is accurate after layout
        const raf = requestAnimationFrame(() => {
            const rect = el.getBoundingClientRect();
            // Already in viewport? Show immediately (hero / above-fold content)
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                setTimeout(() => setVisible(true), delay);
                return;
            }

            // Off-screen — use IntersectionObserver
            const observer = new IntersectionObserver(
                (entries) => {
                    if (entries[0].isIntersecting) {
                        setTimeout(() => setVisible(true), delay);
                        observer.disconnect();
                    }
                },
                { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
            );
            observer.observe(el);
            return () => observer.disconnect();
        });

        return () => cancelAnimationFrame(raf);
    }, [mounted, delay]);

    const offsetMap = {
        bottom: "0, 18px",
        left: "-18px, 0",
        right: "18px, 0",
    };

    // Before JS hydrates: render children completely visible (no flash/blank)
    if (!mounted) {
        return (
            <div ref={ref} className={className} style={style}>
                {children}
            </div>
        );
    }

    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translate(0,0)" : `translate(${offsetMap[from]})`,
                transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
                willChange: "opacity, transform",
                ...style,
            }}
        >
            {children}
        </div>
    );
}
