import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Medyournal — Smarter Oncology Follow-up",
  description:
    "Medyournal continuously monitors oncological patients through Apple Watch biometrics and adaptive questionnaires, giving primary care physicians a real-time view of every patient.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
