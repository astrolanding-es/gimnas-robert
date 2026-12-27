import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { defaultLocale, languages as locales, pageForSlug, pathFor } from "./lib/public-paths"
import type { Locale } from "./lib/i18n"

// Idioma que pide el visitante, o undefined si no indica ninguno (p. ej. Googlebot).
function preferredLocale(request: NextRequest): Locale | undefined {
  // Check if locale is stored in cookie
  const localeCookie = request.cookies.get("NEXT_LOCALE")?.value
  if (localeCookie === "ca" || localeCookie === "es") {
    return localeCookie
  }

  // Check Accept-Language header
  const acceptLanguage = request.headers.get("accept-language")
  if (acceptLanguage) {
    const preferred = acceptLanguage
      .split(",")
      .map((lang) => lang.split(";")[0].trim().toLowerCase())
      .find((lang) => locales.some((locale) => lang.startsWith(locale)))

    if (preferred) return locales.find((l) => preferred.startsWith(l))
  }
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
  const preferred = preferredLocale(request)
  const locale = preferred ?? defaultLocale
  const page = pageForSlug(pathname.slice(1))
  const target = request.nextUrl.clone()
  target.pathname = page ? pathFor(page, locale) : `/${locale}${pathname}`
  // Sin preferencia el destino es siempre el mismo: con un 307, Google indexaba "/" en lugar de "/ca".
  // no-store evita que el navegador recuerde el 308 si después se cambia de idioma.
  const response = NextResponse.redirect(target, preferred ? 307 : 308)
  response.headers.set("Cache-Control", "private, no-store")
  response.headers.set("Vary", "Accept-Language, Cookie")
  response.cookies.set("NEXT_LOCALE", locale, { maxAge: 31536000 })

  return response
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images|.*\\..*).*)"],
}
