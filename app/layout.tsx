import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EuroLeague 38-0 | The Perfect Season",
  description:
    "Draft five EuroLeague legends across five eras and chase a perfect 38-0 season.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-arena-black text-white antialiased">{children}</body>
    </html>
  );
}
