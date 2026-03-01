import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
    title: "Contact Even Academy | Hiring & Program Partnerships",
    description:
        "Connect for hiring partnerships, advisory work, research commissions, or funding opportunities. Join our mission. We respond to all inquiries within 48h.",
    alternates: {
        canonical: "/contact",
    }
};

export default function ContactPage() {
    return <ContactClient />;
}
