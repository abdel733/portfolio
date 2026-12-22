import type { Metadata } from "next";
import "./globals.css";
import { getRequestLocale } from "./language";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  applicationName: "ALIM OS",
  authors: [{ name: "Abdel-Alim Alassane" }],
  creator: "Abdel-Alim Alassane",
  openGraph: {
    type: "website",
    title: "Abdel-Alim Alassane — Développeur Full Stack",
    description:
      "Portfolio bilingue de Abdel-Alim Alassane: projets, technologies et parcours professionnel.",
    images: [{ url: "/abdel-alim.jpg", width: 1200, height: 1600 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdel-Alim Alassane — Développeur Full Stack",
    description:
      "Portfolio bilingue de Abdel-Alim Alassane: projets, technologies et parcours professionnel.",
    images: ["/abdel-alim.jpg"],
  },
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
