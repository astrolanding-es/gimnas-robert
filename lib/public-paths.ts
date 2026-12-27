import type { Locale } from "./i18n"

export const origin = "https://www.gimnasrobert.es"
export const languages = ["ca", "es"] as const
export const defaultLocale = "ca"

// Una única pareja de rutas por página. Las rutas alternativas no se publican en el sitemap.
export const slugs = {
  home: { ca: "", es: "" },
  about: { ca: "el-gimnas", es: "el-gimnasio" },
  services: { ca: "serveis", es: "servicios" },
  prices: { ca: "preus", es: "precios" },
  schedule: { ca: "horaris", es: "horarios" },
  gallery: { ca: "galeria", es: "galeria" },
  contact: { ca: "contacte", es: "contacto" },
  legal_notice: { ca: "avis-legal", es: "aviso-legal" },
  privacy: { ca: "politica-de-privacitat", es: "politica-de-privacidad" },
  accessibility: { ca: "accessibilitat", es: "accesibilidad" },
  sitemap: { ca: "mapa-web", es: "mapa-web" },
} as const

export type PageKey = keyof typeof slugs
export const pages = Object.keys(slugs) as PageKey[]

export function pathFor(page: PageKey, locale: Locale) {
  const slug = slugs[page][locale]
  return slug ? `/${locale}/${slug}` : `/${locale}`
}

export function pageForSlug(slug: string) {
  return pages.find((page) => slugs[page].ca === slug || slugs[page].es === slug)
}

export function localizedUrls(page: PageKey) {
  return { ca: origin + pathFor(page, "ca"), es: origin + pathFor(page, "es") }
}
