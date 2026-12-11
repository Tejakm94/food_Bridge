import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FoodBridge | Share food. Share hope.",
  description: "FoodBridge connects surplus food donors with verified organisations serving communities across Karnataka."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
