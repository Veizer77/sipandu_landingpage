import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SIPANDU — Transformasi Digital Posyandu ILP Terpadu",
  description: "Sistem Informasi Posyandu Terpadu untuk Integrasi Layanan Primer (ILP). Pencatatan presisi balita, bumil, lansia, kalkulasi otomatis Z-Score WHO, dan monitoring terintegrasi.",
  keywords: ["SIPANDU", "Posyandu ILP", "Kalkulator Z-Score WHO", "Stunting", "Posyandu Digital", "Kader Posyandu", "Bidan Desa", "Kesehatan Desa"],
  openGraph: {
    title: "SIPANDU — Transformasi Digital Posyandu ILP Terpadu",
    description: "Digitalisasi alur 5 meja posyandu, kalkulasi Z-Score WHO otomatis, pemantauan siklus hidup, dan pelaporan instan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakarta.variable}>
      <head>
        <link rel="icon" href="/logo/logo_only.png" type="image/png" />
      </head>
      <body className="min-h-screen bg-[#FDFBF7] text-slate-900 antialiased selection:bg-teal-500/20">
        {children}
      </body>
    </html>
  );
}
