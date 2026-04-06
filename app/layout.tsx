import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gyanendra-portfolio.dev"),
  title: {
    default: "Gyanendra Sah | Web Developer, DevOps & Cybersecurity",
    template: "%s | Gyanendra Sah",
  },
  description:
    "Premium portfolio of Gyanendra Sah - web developer, DevOps enthusiast, cybersecurity student, and founder of DevMind Solution.",
  keywords: [
    "Gyanendra Sah",
    "Web Developer",
    "DevOps",
    "Cybersecurity",
    "DevMind Solution",
    "Next.js Portfolio",
  ],
  openGraph: {
    title: "Gyanendra Sah Portfolio",
    description:
      "I build scalable digital solutions and websites that help businesses grow.",
    type: "website",
    url: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Navbar />
        <main className="page-shell">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
