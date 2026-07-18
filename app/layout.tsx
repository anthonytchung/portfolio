import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Anthony Chung | Portfolio",
  description: "Anthony Chung's portfolio, presented as a faithful Windows 7 desktop experience.",
  openGraph: {
    title: "Anthony Chung | Portfolio",
    description: "A software portfolio presented as a faithful Windows 7 desktop experience.",
    images: [{ url: "/portfolio-preview.jpg", width: 1200, height: 630, alt: "Anthony Chung's Windows 7 portfolio desktop" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Anthony Chung | Portfolio",
    description: "A software portfolio presented as a faithful Windows 7 desktop experience.",
    images: ["/portfolio-preview.jpg"]
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
