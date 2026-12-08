import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

import { profile } from "@/data/portfolio";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], axes: ["opsz"], variable: "--font-display" });
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

const title = `${profile.name} | ${profile.title}`;
const description = "Senior Full Stack Developer in Bangkok with 8+ years in Java, Laravel, Node.js, React and TypeScript.";

export const metadata: Metadata = {
    metadataBase: new URL(profile.site),
    title,
    description,
    alternates: { canonical: "/" },
    icons: { icon: "/mth-logo.png" },
    openGraph: { title, description, url: "/", type: "website", images: [{ url: "/og.png", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export const viewport: Viewport = {
    themeColor: "#F1EDE1",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
            <body>{children}</body>
        </html>
    );
}
