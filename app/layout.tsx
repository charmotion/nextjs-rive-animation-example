import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js Rive animation example (App Router)",
  description:
    "Rive in Next.js 16 with the App Router: a Client Component with useRive and Data Binding, rendered from a Server Component, lazy loaded with next/dynamic, self-hosted WASM.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
