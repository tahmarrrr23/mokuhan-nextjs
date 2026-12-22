import "@/styles/globals.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Mokuhan Next.js", template: "%s | Mokuhan Next.js" },
  description: "Where wood meets ink, silence becomes art.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
