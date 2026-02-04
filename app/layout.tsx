import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Girl Hinge",
  description: "see life on the other side",
  openGraph: {
    type: "website",
    url: "https://girlhinge.com",
    title: "Girl Hinge",
    description: "see life on the other side",
    images: [
      {
        url: "https://girlhinge.com/assets/chat-screenshot.jpg",
        width: 1200,
        height: 630,
        alt: "Girl Hinge Chat Example",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Girl Hinge",
    description: "see life on the other side",
    images: ["https://girlhinge.com/assets/chat-screenshot.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
