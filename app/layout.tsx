import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "BurnoutEWS - AI-Powered Employee Burnout Prediction",
  description:
    "Predict employee burnout before it happens. AI-powered insights to reduce attrition and improve workforce performance.",
  keywords: [
    "HR analytics",
    "employee burnout",
    "attrition prediction",
    "workforce management",
    "AI HR tools",
  ],
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
