import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import InstallBanner from "../components/InstallBanner"; // 👈 1. إضافة الاستدعاء هنا

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 1. بيانات الموقع والتطبيق (كما هي تماماً)
export const metadata: Metadata = {
  title: "صيدلية المختار",
  description: "القائمة الموحدة للأدوية",
  manifest: '/manifest.json',
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  }
};

// 2. إعدادات الهاتف والألوان (كما هي تماماً)
export const viewport: Viewport = {
  themeColor: '#1e3a8a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <InstallBanner /> {/* 👈 2. وضعنا اللافتة هنا لتظهر فوق كل الصفحات */}
      </body>
    </html>
  );
}