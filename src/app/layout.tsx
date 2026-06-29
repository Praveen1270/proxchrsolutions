import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PROXC HR Solutions LLP | Business & Compliance Services Hyderabad",
  description:
    "One stop solution for GST filing, company registration, trade license, payroll, DSC, MSME, ITR and more in Hyderabad, Telangana.",
  keywords:
    "GST registration Hyderabad, company registration Hyderabad, ITR filing, MSME license, trade license Begumpet",
  openGraph: {
    title: "PROXC HR Solutions LLP",
    description: "Business & Compliance Services in Hyderabad",
    url: "https://proxchr.com",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/uploaded.png", sizes: "any", type: "image/png" },
    ],
    apple: { url: "/uploaded.png", sizes: "any" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="antialiased font-sans">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
