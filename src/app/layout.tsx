import type { Metadata, Viewport } from "next";
import { Cinzel, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "URSABASTIN — Sovereign Systems & Cybernetic Conglomerate",
  description: "Personal portfolio and monolith showcase for URSABASTIN. Architecture, House of Sabastin Conglomerate, The Codex, and Sovereign Technical Arsenal.",
  keywords: ["URSABASTIN", "House of Sabastin", "Brain OS", "Nest Of Picks", "Sabios Interactive", "Autonomous AI Labs", "Systems Architecture", "Digital Sovereignty"],
  authors: [{ name: "URSABASTIN" }],
  openGraph: {
    title: "URSABASTIN — Surrealist Monolith",
    description: "Sovereign Systems, Cognitive Orchestration, & High-Performance Architecture.",
    url: "https://ursabastin.me",
    siteName: "URSABASTIN",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "URSABASTIN — Surrealist Monolith",
    description: "Sovereign Systems, Cognitive Orchestration, & High-Performance Architecture.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#030305",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${cinzel.variable} ${jetbrainsMono.variable} bg-obsidian text-zinc-300 font-mono antialiased selection:bg-indigo-500/30 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
