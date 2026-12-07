import type { Metadata, Viewport } from "next";
import { Montserrat, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fracspace — Invest in Premium Holiday Homes",
  description:
    "Co-own luxury holiday homes across India through fractional ownership. Earn rental income, benefit from capital appreciation, and let Fracspace manage everything.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${poppins.variable} scroll-smooth`}
    >
      <body className="m-0 bg-[#0A1450] antialiased">
        {children}
        <Script src="/fracspace-chat.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
