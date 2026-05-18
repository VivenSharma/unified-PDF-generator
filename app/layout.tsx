import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unified Document Generator",
  description: "Single API and UI for acharya document generators"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-inter">{children}</body>
    </html>
  );
}
