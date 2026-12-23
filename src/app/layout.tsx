import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppProviders } from "@/providers/AppProviders";
import { AIAssistant } from "@/components/ai/AIAssistant";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CaterPro — Professional Catering Services",
    template: "%s | CaterPro",
  },
  description:
    "CaterPro connects hosts with professional catering teams for weddings, corporate events and celebrations of every size.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
  <AppProviders>
    {children}
    <AIAssistant />
  </AppProviders>
</body>
    </html>
  );
}
