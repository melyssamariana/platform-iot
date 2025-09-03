import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "../components/Navbar";
import "./globals.css";
import type { ReactNode } from "react";
import { Box, ThemeProvider, createTheme } from "@mui/material";
import ClientMain from "../components/ClientMain";
// ...removido theme customizado...

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dashboard IoT - CERISE",
  description: "Dashboard para gerenciamento de dispositivos IoT",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        style={{ background: "#393E46", color: "#ffffff" }}
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
        <Navbar />
        <ClientMain>{children}</ClientMain>
      </body>
    </html>
  );
}
