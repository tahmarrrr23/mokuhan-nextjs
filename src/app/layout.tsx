import "@/styles/globals.css";

import type { Metadata } from "next";

import { Header } from "@/components/layout/header/header";

export const metadata: Metadata = {
  title: { default: "Mokuhan Next.js", template: "%s | Mokuhan Next.js" },
  description: "Where wood meets ink, silence becomes art.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header environment={process.env.NODE_ENV} />
        <main>{children}</main>
      </body>
    </html>
  );
}
