import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ProposeAI — AI-Powered Proposals for Freelancers",
  description: "Turn a 2-hour proposal into a 2-minute one. AI-generated professional proposals that win clients.",
  keywords: "proposal generator, freelance proposals, AI proposals, client proposals",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${inter.className} min-h-full bg-gray-50 text-gray-900`}>{children}</body>
    </html>
  );
}
