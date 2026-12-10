import type { Metadata } from "next";
import { Oswald, Space_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
  weight: ["500", "600", "700"],
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "DIRUMA COFFEE & LIVING — Jl. Sultan Agung No. 255, Purwokerto",
  description:
    "Coffee shop dan ruang hidup (living space) di Purwokerto Selatan, Jl. Sultan Agung No. 255. Kopi hangat, sajian rumahan, dan sudut nyaman setiap hari 07.00 - 22.00 WIB.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${oswald.variable} ${spaceMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#FFFFFF] text-[#1E4D3B] antialiased selection:bg-[#E6EFEA] selection:text-[#1E4D3B]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
