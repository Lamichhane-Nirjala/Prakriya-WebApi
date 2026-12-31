import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PRAKRIYA | Government & Visa Service Assistance",
  description:
    "Find requirements, documents, offices, fees and steps for Nepal's government and visa services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
