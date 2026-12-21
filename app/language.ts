import { cookies, headers } from "next/headers";

export async function getRequestLocale(): Promise<"fr" | "en"> {
  const cookieStore = await cookies();
  const savedLocale = cookieStore.get("portfolio-locale")?.value;

  if (savedLocale === "fr" || savedLocale === "en") return savedLocale;

  const requestHeaders = await headers();
  const acceptedLanguages = requestHeaders.get("accept-language") ?? "";
  const preferredLanguage = acceptedLanguages
    .split(",")
    .map((entry) => {
      const [language, quality] = entry.trim().split(";q=");
      return {
        language: language.toLowerCase(),
        quality: quality ? Number(quality) : 1,
      };
    })
    .filter((entry) => Number.isFinite(entry.quality) && entry.quality > 0)
    .sort((a, b) => b.quality - a.quality)
    .find((entry) => entry.language.startsWith("fr") || entry.language.startsWith("en"));

  return preferredLanguage?.language.startsWith("fr") ? "fr" : "en";
}
