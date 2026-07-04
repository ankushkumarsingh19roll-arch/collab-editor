import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Collab Editor",
  description: "Real-time AI collaborative document editor",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}