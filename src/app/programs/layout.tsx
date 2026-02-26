import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Training Programs | Even Academy",
    description: "Four training verticals: Mobility, Platform Economy, EV & Green Energy, AI & Digital Tech. 6–12 week programs with guaranteed employer interviews.",
};

export default function ProgramsLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
