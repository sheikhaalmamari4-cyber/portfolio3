import type { Metadata } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sheikha Abdullah Almamari — Networks, Databases & Web Developer",
  description:
    "Portfolio of Sheikha Abdullah Almamari — Networks & Databases student at Sohar University, front-end & web developer, and AI & tech enthusiast based in Liwa, Oman.",
  openGraph: {
    title: "Sheikha Abdullah Almamari — Portfolio",
    description:
      "Building smart networks, databases & interactive digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-forest-950 text-foreground">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
