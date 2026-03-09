import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rasmus Empire — AI Agent Ecosystem",
  description:
    "A personal AI agent empire. Autonomous agents designed to build, analyze, write, and architect the future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
