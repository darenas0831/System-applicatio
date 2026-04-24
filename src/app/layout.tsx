
import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Flured Technical App",
  description: "Sistema de gestión de tickets técnicos para Flured ISP",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${outfit.variable} font-sans bg-slate-950 text-slate-50 min-h-screen`}>
        <div className="max-w-md mx-auto min-h-screen bg-slate-900 shadow-2xl overflow-hidden relative border-x border-slate-800">
          {children}
        </div>
      </body>
    </html>
  );
}
