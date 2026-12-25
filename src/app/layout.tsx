import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import MobileContactBar from "@/components/MobileContactBar";
import ThemeToggle from "@/components/ThemeToggle";
import { siteConfig } from "@/lib/siteConfig";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const themeInitScript = `
  (function () {
    try {
      var saved = localStorage.getItem("theme");
      if (saved === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } catch (e) {}
  })();
`;

export const metadata: Metadata = {
  title: `${siteConfig.name} | Tax, GST & Financial Consultants in Contai`,
  description: `Trusted tax consultant and financial advisory firm in Contai, Purba Medinipur, West Bengal. GST registration, ITR filing, company incorporation, and compliance. GSTIN: ${siteConfig.gstin}.`,
};

export const viewport: Viewport = {
  themeColor: "#0B2545",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} scroll-smooth scroll-pt-20`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className="font-sans bg-glass-mesh text-slate-900 dark:text-slate-100 min-h-screen"
        suppressHydrationWarning
      >
        <Navbar />
        {children}
        <ThemeToggle />
        <WhatsAppFAB />
        <MobileContactBar />
      </body>
    </html>
  );
}
