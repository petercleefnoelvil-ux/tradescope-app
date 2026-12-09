import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TradeScope — Market workspace",
  description: "A focused workspace for studying financial markets.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
