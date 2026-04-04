import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Viação Mairiporã",
  description: "Horários oficiais — Rodoviária de Mairiporã",
  manifest: "/manifest.json"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}
