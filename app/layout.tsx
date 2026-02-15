// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import TopInfoBar from "./components/TopInfoBar";
import Header from "./components/Header";
import Footer from "./components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ElectroHub | Premium Electronics & Mobile Shop",
  description:
    "Your ultimate destination for cutting-edge technology and premium electronics.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: inter.style.fontFamily,
          backgroundColor: "#f6f8f6",
          color: "#0f172a",
          margin: 0,
          padding: 0,
          transition: "colors 0.3s ease",
        }}
      >
        <TopInfoBar />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
