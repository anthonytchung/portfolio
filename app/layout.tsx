import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anthony Chung | Portfolio",
  description: "Anthony Chung's portfolio, presented as a faithful Windows 7 desktop experience."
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
