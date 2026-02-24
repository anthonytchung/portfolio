import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anthony Chung Portfolio Wireframe",
  description: "Windows 7 style portfolio wireframe built with Next.js and 7.css"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://unpkg.com/7.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
