import type { Metadata } from "next";

export const siteName = "Minuka Dinsitha";
export const siteDescription = "Minuka Dinsitha — Cybersecurity undergraduate, developer, mathematics tutor, and aspiring entrepreneur based in Ganemulla, Sri Lanka.";
export const publicRoutes = ["/", "/about", "/it", "/projects", "/tutor", "/achievements", "/entrepreneurship", "/contact"] as const;

/** No guessed domain or localhost canonical is published when setup is incomplete. */
export function getSiteUrl(value = process.env.SITE_URL): string | undefined {
  if (!value?.trim()) return undefined;
  let url: URL;
  try { url = new URL(value.trim()); } catch { throw new Error("SITE_URL must be an absolute HTTPS origin."); }
  if (url.protocol !== "https:" || url.username || url.password || url.port || url.pathname !== "/" || url.search || url.hash || !url.hostname.includes(".") || url.hostname.endsWith(".localhost") || /^[\d.]+$/.test(url.hostname)) {
    throw new Error("SITE_URL must be a public HTTPS origin without a path, port, credentials, query or fragment.");
  }
  return url.origin;
}

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  const origin = getSiteUrl();
  const url = origin ? new URL(path, `${origin}/`).href : undefined;
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      type: "website", siteName,
      title: path === "/" ? title : `${title} — ${siteName}`,
      description,
      ...(url ? { url } : {}),
    },
    twitter: { card: "summary", title: path === "/" ? title : `${title} — ${siteName}`, description },
  };
}
