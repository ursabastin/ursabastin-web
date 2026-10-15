import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "URSABASTIN // COMING SOON — Cyberpunk Agitator Intercept",
  description: "Signal breach detected. Sovereign systems, House of Sabastin, and autonomous intelligence architectures are undergoing reconstructive compilation. Broadcast active.",
  keywords: ["URSABASTIN", "Coming Soon", "Cyberpunk Agitator", "House of Sabastin", "Sovereign Systems", "Autonomous AI", "Digital Sovereignty"],
  authors: [{ name: "URSABASTIN" }],
  openGraph: {
    title: "URSABASTIN // COMING SOON [SIGNAL BREACH]",
    description: "Sovereign Systems & Autonomous Architectures compiling. Stay tuned to the frequency.",
    url: "https://ursabastin.me",
    siteName: "URSABASTIN",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "URSABASTIN // COMING SOON",
    description: "Sovereign Systems & Autonomous Architectures compiling. Stay tuned to the frequency.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#F4F3ED",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-agitator-paper text-agitator-black font-mono antialiased selection:bg-agitator-yellow selection:text-agitator-black min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}

