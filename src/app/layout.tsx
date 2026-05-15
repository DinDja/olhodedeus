import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import MatrixRain from "@/components/MatrixRain";
import { Toaster } from "@/components/ui/Toaster";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "O Olho de Deus | Oportunidades B2B",
  description: "Automacao cyberpunk para mapear, qualificar e operar oportunidades comerciais de TI",
  keywords: ["oportunidades", "b2b", "ti", "saas", "automacao comercial", "pipeline"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${inter.variable} antialiased`}>
        <MatrixRain />
        <div className="relative z-10">
          {children}
        </div>
        <Toaster />
      </body>
    </html>
  );
}
