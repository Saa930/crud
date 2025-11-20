import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Providers from "@/src/components/Providers";
import ThemeToggle from "@/src/components/ThemeToggle";
import Navigation from "@/src/components/Navigation";

export const metadata: Metadata = {
  title: "DATA SISWA",
  description: "CRUD Data Siswa dengan Backend Python",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <Providers />
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h1 style={{ fontSize: 28, fontWeight: 700 }}>DATA SISWA</h1>
            <ThemeToggle />
          </div>
          <Navigation />
          {children}
        </div>
      </body>
    </html>
  );
}
