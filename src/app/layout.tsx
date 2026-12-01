import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./phase7.css";
import "./product-options.css";
import SiteFooter from "./site-footer";
import { homeHero, publicPageMetadata } from "./(phase2)/shared";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...publicPageMetadata("Explore prescription weight loss options", homeHero.description, {
    url: "https://www.getalture.com/images/alture-social-preview.png",
    width: 1200,
    height: 630,
    alt: "Alture",
  }),
  robots: { index: false, follow: false },
  icons: { icon: "/alture-icon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
