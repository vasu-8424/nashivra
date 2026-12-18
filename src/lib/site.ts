import { NASHIVRA_BRAND } from "@/data/nashivra";

/** Returns the normalized canonical site URL from env or brand domain fallback. */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return NASHIVRA_BRAND.url;
  try {
    const parsed = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    return parsed.origin;
  } catch {
    return NASHIVRA_BRAND.url;
  }
}
