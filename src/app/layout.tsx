import type { Metadata } from "next";
import { Sora, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Even Academy | Women's Workforce Training & Mobility India",
    template: "%s | Even Academy",
  },
  description:
    "Even Academy trains Indian women for mobility, EV manufacturing, and platform economy roles. 2,500+ graduates with a 72% placement rate. Mobilizing the future.",
  keywords: ["women workforce training", "mobility training India", "EV training women", "women employment India", "gender inclusive workforce"],
  metadataBase: new URL("https://evenacademy.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Even Academy",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Even Academy | Women's Workforce Training India",
    description: "Empowering women with mobility, tech, and workforce readiness skills for India's growing economy.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sora.variable} ${dmSans.variable}`}>
      <body style={{ fontFamily: "var(--font-dm-sans, 'DM Sans', 'Helvetica Neue', Arial, sans-serif)" }}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
