import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { languages as locales, pageForSlug, pathFor } from "./lib/public-paths"
import type { Locale } from "./lib/i18n"

const defaultLocale = "ca"

function getLocale(request: NextRequest): Locale {
  // Check if locale is stored in cookie
  const localeCookie = request.cookies.get("NEXT_LOCALE")?.value
  if (localeCookie === "ca" || localeCookie === "es") {
    return localeCookie
  }

  // Check Accept-Language header
  const acceptLanguage = request.headers.get("accept-language")
  if (acceptLanguage) {
    const preferredLocale = acceptLanguage
      .split(",")
      .map((lang) => lang.split(";")[0].trim().toLowerCase())
      .find((lang) => locales.some((locale) => lang.startsWith(locale)))

    if (preferredLocale) {
      const locale = locales.find((l) => preferredLocale.startsWith(l))
      if (locale) return locale
    }
  }

  return defaultLocale
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  const [, prefix, ...parts] = pathname.split("/")
  if (prefix === "ca" || prefix === "es") {
    // Las antiguas rutas mixtas (p. ej. /es/serveis) mostraban contenido duplicado.
    const page = pageForSlug(parts.join("/"))
    if (page && pathFor(page, prefix) !== pathname) {
      const target = request.nextUrl.clone()
      target.pathname = pathFor(page, prefix)
      return NextResponse.redirect(target, 308)
    }
    const headers = new Headers(request.headers)
    headers.set("x-gimnas-locale", prefix)
    return NextResponse.next({ request: { headers } })
  }

  // Solo negociar el idioma en entradas sin prefijo. Conservar la consulta.
  const locale = getLocale(request)
  const page = pageForSlug(pathname.slice(1))
  const target = request.nextUrl.clone()
  target.pathname = page ? pathFor(page, locale) : `/${locale}${pathname}`
  const response = NextResponse.redirect(target)
  response.headers.set("Cache-Control", "private, no-store")
  response.headers.set("Vary", "Accept-Language, Cookie")
  response.cookies.set("NEXT_LOCALE", locale, { maxAge: 31536000 })

  return response
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images|.*\\..*).*)"],
}
