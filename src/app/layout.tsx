import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./phase7.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ALTURE | Weight Loss, Elevated.",
  robots: { index: false, follow: false },
  icons: { icon: "/alture-icon.svg" },
  openGraph: { title: "ALTURE | Weight Loss, Elevated.", description: "A more transparent approach to medical weight management.", images: [{url:"/images/alture-vial-concept.jpg"}] },
  description:
    "Explore medical weight-management options and learn what to expect from independent clinical care.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
