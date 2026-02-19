import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { StoreProvider } from "@/lib/store-context";
import { Toaster } from "sonner";

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "FoxShop - Your Minimal Store",
  description: "A clean, modern e-commerce experience built with Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <StoreProvider>
          {children}
          <Toaster position="bottom-right" richColors />
        </StoreProvider>
      </body>
    </html>
  );
}
