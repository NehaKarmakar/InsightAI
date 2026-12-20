
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "InsightAI | AI-Powered Analytics Dashboard",
    template: "%s | InsightAI",
  },
  description:
    "InsightAI is an AI-powered analytics dashboard for business insights, revenue tracking, user analytics, interactive reports, and intelligent AI assistance.",
  keywords: [
    "InsightAI",
    "AI Analytics Dashboard",
    "Business Analytics",
    "Revenue Analytics",
    "User Analytics",
    "AI Business Insights",
    "Data Visualization",
  ],
  applicationName: "InsightAI",
  authors: [{ name: "InsightAI Development Team" }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "InsightAI | AI-Powered Analytics Dashboard",
    description:
      "Explore business analytics, revenue trends, user activity, and AI-powered insights with InsightAI.",
    siteName: "InsightAI",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "InsightAI | AI-Powered Analytics Dashboard",
    description:
      "AI-powered analytics, business insights, and revenue tracking in one dashboard.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
