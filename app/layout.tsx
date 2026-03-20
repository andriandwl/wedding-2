import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Denada & Andrian — Wedding Invitation",
  description:
    "Join us as we celebrate our love. September 14, 2025 · Bali, Indonesia",
  openGraph: {
    title: "Denada & Andrian — Wedding Invitation",
    description:
      "Join us as we celebrate our love. September 14, 2025 · Bali, Indonesia",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts preconnect */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
