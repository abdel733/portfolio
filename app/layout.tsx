import type { Metadata } from "next";
import "./globals.css";
import { getRequestLocale } from "./language";

export const metadata: Metadata = {
  applicationName: "ALIM OS",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestLocale();

  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
