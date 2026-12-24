import { SITE, routes } from "@/lib/site"; import { docs } from "@/lib/docs"; import { apps } from "@/lib/features"; import { releases } from "@/lib/releases";
export const dynamic = "force-static";
export default function sitemap() { return [...routes, ...docs.map((d) => `/docs/${d.slug}/`), ...apps.map((a) => `/apps/${a.slug}/`), ...releases.map((r) => `/releases/${r.version}/`)].map((p) => ({ url: SITE + p })); }
