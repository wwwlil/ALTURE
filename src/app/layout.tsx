import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./phase7.css";
import "./product-options.css";
import SiteFooter from "./site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ALTURE | Your Years, Elevated.",
  robots: { index: false, follow: false },
  icons: { icon: "/alture-icon.svg" },
  openGraph: { title: "ALTURE | Your Years, Elevated.", description: "Movement, longevity and informed wellness.", images: [{url:"/images/hero.jpg"}] },
  description:
    "A modern approach to wellness, movement, and longevity. Discover ALTURE and a more informed approach to living well.",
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
