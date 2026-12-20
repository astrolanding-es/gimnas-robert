"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu, X, Globe } from "lucide-react"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { pageForSlug, pathFor } from "@/lib/public-paths"
import { Button } from "@/components/ui/button"
import type { Locale, getTranslations } from "@/lib/i18n"

interface HeaderProps {
  locale: Locale
  nav: ReturnType<typeof getTranslations>["nav"]
}

export function Header({ locale, nav }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigation = (["home", "about", "services", "prices", "schedule", "gallery", "contact"] as const)
    .map((page) => ({ name: nav[page], href: pathFor(page, locale) }))

  const pathname = usePathname()
  const page = pageForSlug(pathname.split("/").slice(2).join("/")) ?? "home"
  const newLocale = locale === "ca" ? "es" : "ca"
  const languageHref = pathFor(page, newLocale)
  const rememberLanguage = () => {
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-white/10">
      <nav className="container mx-auto px-4 py-4" aria-label={locale === "ca" ? "Navegació principal" : "Navegación principal"}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="relative w-10 h-10">
              <Image
                src="/images/opt/logo-gimnas-robert.png"
                alt={locale === "ca" ? "Logotip del Gimnàs Robert" : "Logotipo de Gimnàs Robert"}
                aria-hidden="true"
                fill
                className="object-contain"
                fetchPriority="low"
              />
            </div>
            <div className="text-xl font-bold text-white">
              <span className="text-primary">GIMNÀS</span> ROBERT
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-white/80 hover:text-primary transition-colors"
              >
                {item.name}
              </Link>
            ))}

            <Button asChild variant="ghost" size="icon" className="text-white/80 hover:text-primary">
              <a
                href={languageHref}
                hrefLang={newLocale}
                lang={newLocale}
                onClick={rememberLanguage}
                aria-label={newLocale === "es" ? "Ver en español" : "Veure en català"}
              >
                <Globe className="h-5 w-5" />
                <span className="ml-1 text-xs">{newLocale.toUpperCase()}</span>
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-white p-2"
            aria-label={locale === "ca" ? "Menú de navegació" : "Menú de navegación"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-white/10 pt-4">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-white/80 hover:text-primary transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Button asChild variant="ghost" className="justify-start text-white/80 hover:text-primary">
                <a href={languageHref} hrefLang={newLocale} lang={newLocale} onClick={rememberLanguage}>
                  <Globe className="h-5 w-5 mr-2" />
                  {newLocale === "es" ? "Español" : "Català"}
                </a>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
