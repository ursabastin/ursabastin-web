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
  metadataBase: new URL("https://ursabastin.me"),
  title: "URSABASTIN — AI-Orchestrated Product Showcase",
  description:
    "Products conceived and directed by Ursabastin, built end-to-end by orchestrating AI across multiple platforms.",
  keywords: [
    "URSABASTIN",
    "Ursabastin",
    "Brain OS",
    "OmniFlow PRO",
    "AI Product Creation",
  ],
  authors: [{ name: "URSABASTIN" }],
  openGraph: {
    title: "URSABASTIN — AI-Orchestrated Product Showcase",
    description:
      "Human product vision and direction. 100% AI-generated code and execution across multiple platforms.",
    url: "https://ursabastin.me",
    siteName: "URSABASTIN",
    images: [
      {
        url: "/ursabastin-pfp.png",
        width: 74,
        height: 74,
        alt: "URSABASTIN Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "URSABASTIN — AI-Orchestrated Product Showcase",
    description:
      "Human product vision and direction. 100% AI-generated code and execution across multiple platforms.",
    images: ["/ursabastin-pfp.png"],
  },
  icons: {
    icon: [
      { url: "/ursabastin-pfp.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/ursabastin-pfp.png",
    apple: "/ursabastin-pfp.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ECE9DF",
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
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-noir-bg text-noir-bone font-mono antialiased selection:bg-noir-bone selection:text-noir-bg min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
