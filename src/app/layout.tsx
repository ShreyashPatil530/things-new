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
    default: "Even Academy | Women's Workforce Training India",
    template: "%s | Even Academy",
  },
  description:
    "Even Academy trains women for mobility, EV, platform economy, and AI roles in India. 2,500+ trained. 72% placement rate. Mobilizing women for the future of work.",
  keywords: ["women workforce training", "mobility training India", "EV training women", "women employment India", "gender inclusive workforce"],
  metadataBase: new URL("https://evenacademy.in"),
  openGraph: {
    type: "website",
    siteName: "Even Academy",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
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
