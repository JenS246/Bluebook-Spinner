import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bluebook Spinner",
  description: "A classroom spinner for Bluebook 22nd Edition review prompts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
