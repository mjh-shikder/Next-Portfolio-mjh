import { Geist, Geist_Mono, Hurricane } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const hurricane = Hurricane({
  variable: "--font-hurricane",
  weight: "400",
  subsets: ["latin"],
});

export const metadata = {
  title: "MJH Shikder | React & Next.js Developer",
  description:
    "Portfolio of Md Jubair Hossain (MJH Shikder) — React & Next.js developer building high-performance, scalable web applications.",
  keywords: [
    "MJH Shikder",
    "Md Jubair Hossain",
    "React Developer",
    "Next.js Developer",
    "Frontend Engineer",
    "Full Stack Developer",
    "Web Developer Portfolio",
  ],
  authors: [{ name: "Md Jubair Hossain", url: "https://www.mjhshikder.com/" }],
  metadataBase: new URL("https://www.mjhshikder.com/"),
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    title: "MJH Shikder | React & Next.js Developer",
    description:
      "High-performance web applications built with React, Next.js & Node.js.",
    url: "https://www.mjhshikder.com/",
    siteName: "MJH Shikder Portfolio",
    images: [
      {
        url: "https://i.ibb.co.com/Cpjg5LrR/mjh-shikder.png",
        width: 1200,
        height: 630,
        alt: "MJH Shikder — React & Next.js Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MJH Shikder | React & Next.js Developer",
    description:
      "High-performance web applications built with React, Next.js & Node.js.",
    images: ["https://i.ibb.co.com/Cpjg5LrR/mjh-shikder.png"],
    creator: "@mjh_shikder",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${hurricane.variable} antialiased min-h-screen bg-[#FAFBFB] text-[#0F172A]`}
      >
        <div className="flex min-h-screen flex-col bg-[#FAFBFB] bg-[radial-gradient(rgba(15,23,42,0.085)_1px,transparent_1px)] bg-[length:24px_24px] text-[#0F172A]">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
        </div>
      </body>
    </html>
  );
}
