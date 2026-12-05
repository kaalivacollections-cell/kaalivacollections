
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaaliva Collections | Clocks, Décor & Lifestyle",
  description:
    "Discover elegant clocks, watches, home décor, gifts and lifestyle products at Kaaliva Collections, Kathmandu, Nepal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
