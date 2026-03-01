import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
    title: "Contact Even Academy | Partner With Us",
    description:
        "Reach out to Even Academy for hiring partnerships, advisory work, research commissions, or funding opportunities. We respond within 48 hours.",
};

export default function ContactPage() {
    return <ContactClient />;
}
