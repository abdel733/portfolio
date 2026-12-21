import type { Metadata } from "next";
import PortfolioClient from "./portfolio-client";
import { getRequestLocale } from "./language";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();

  return {
    title:
      locale === "fr"
        ? "Abdel-Alim Alassane — Développeur Full Stack"
        : "Abdel-Alim Alassane — Full-Stack Developer",
    description:
      locale === "fr"
        ? "Développeur full stack basé au Bénin, créant des produits numériques pour des clients au Bénin et à l'international."
        : "Benin-based full-stack developer building digital products for clients in Benin and around the world.",
  };
}

export default async function HomePage() {
  const locale = await getRequestLocale();
  return <PortfolioClient initialLocale={locale} />;
}
