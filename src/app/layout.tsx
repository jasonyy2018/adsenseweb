import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Header, Footer } from "@/components";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DeskCraft - Build Your Perfect Workspace",
  description: "In-depth tutorials on cable management, KVM setups, and ergonomic desk configurations for tech professionals. Master the art of the hybrid tech workspace.",
  keywords: ["desk setup", "home office", "cable management", "KVM switch", "ergonomic desk", "workspace", "productivity"],
  authors: [{ name: "DeskCraft" }],
  openGraph: {
    title: "DeskCraft - Build Your Perfect Workspace",
    description: "In-depth tutorials on cable management, KVM setups, and ergonomic desk configurations for tech professionals.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "DeskCraft - Build Your Perfect Workspace",
    description: "In-depth tutorials on cable management, KVM setups, and ergonomic desk configurations for tech professionals.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
