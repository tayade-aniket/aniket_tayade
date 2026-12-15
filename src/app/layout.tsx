import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aniket Tayade | AI/ML Engineer",
  description:
    "Portfolio of Aniket Tayade — AI/ML Engineer specializing in agentic LangGraph workflows, evaluation-driven hybrid RAG, LLM guardrails, and production ML systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative overflow-x-hidden bg-[#F8FAFC] text-[#0F172A] selection:bg-sky-500/15 selection:text-sky-700">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
