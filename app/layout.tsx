import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Token Trading Table - Axiom Trade Replica",
  description: "Pixel-perfect replica of Axiom Trade's token discovery table",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0f1419] text-[#e8eaed] antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
