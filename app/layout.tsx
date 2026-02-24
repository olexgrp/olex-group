import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Olex Group",
  description: "Sprzedaż maszyn przemysłowych i surowców",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black overflow-x-auto`}
      >
        {/* WRAPPER STAŁEJ SZEROKOŚCI */}
        <div className="min-w-[1400px]">
          <Navbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}