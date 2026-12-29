import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import chatWidget from "../components/chatWidget";
import "./globals.css";
import ChatWidget from "../components/chatWidget";
import Header from "@/components/Header";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Cedar Dental (demo)",
  description: "A demo dental clinic website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="bg-white font-sans text-slate-900 antialiased">
        <Header />
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
