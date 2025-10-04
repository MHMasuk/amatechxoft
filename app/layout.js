import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Layout from "@/components/Layout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "amatechxoft - Innovative Software Solutions",
  description: "Transform your business with cutting-edge software solutions. We build web applications, mobile apps, cloud solutions, and custom software.",
  keywords: "software development, web development, mobile apps, cloud solutions, custom software, amatechxoft",
  authors: [{ name: "amatechxoft" }],
  openGraph: {
    title: "amatechxoft - Innovative Software Solutions",
    description: "Transform your business with cutting-edge software solutions.",
    url: "http://amatechxoft.com",
    siteName: "amatechxoft",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Layout>
          {children}
        </Layout>
      </body>
    </html>
  );
}
