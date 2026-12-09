import type { MetadataRoute } from "next"
import { profileUrl, siteUrl } from "@/lib/site"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }, { url: profileUrl }]
}
