import type { MetadataRoute } from "next"
import { languages, localizedUrls, pages } from "@/lib/public-paths"

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((page) => {
    const urls = localizedUrls(page)
    return languages.map((locale) => ({
      url: urls[locale],
      alternates: { languages: urls },
    }))
  })
}
