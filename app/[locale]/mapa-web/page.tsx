import { pathFor } from "@/lib/public-paths"
import { metadataFor } from "@/lib/page-metadata"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { getTranslations, type Locale } from "@/lib/i18n"
import Link from "next/link"
import { use } from "react"

export const generateMetadata = metadataFor("sitemap")

export default function SitemapPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = use(params)
  const t = getTranslations(locale)

  const pages = (["home", "about", "services", "prices", "schedule", "gallery", "contact"] as const)
    .map((page) => ({ name: t.nav[page], href: pathFor(page, locale) }))

  const legal = (["legal_notice", "privacy", "accessibility"] as const)
    .map((page) => ({ name: t.footer[page], href: pathFor(page, locale) }))

  return (
    <>
      <Header locale={locale} translations={t} />
      <main>
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <h1 className="text-4xl font-bold mb-8 text-neutral">{t.footer.sitemap}</h1>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold mb-4 text-neutral">
                  {locale === "ca" ? "Pàgines principals" : "Páginas principales"}
                </h2>
                <ul className="space-y-3">
                  {pages.map((page) => (
                    <li key={page.href}>
                      <Link href={page.href} className="text-primary hover:underline text-lg">
                        {page.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4 text-neutral">
                  {locale === "ca" ? "Informació legal" : "Información legal"}
                </h2>
                <ul className="space-y-3">
                  {legal.map((page) => (
                    <li key={page.href}>
                      <Link href={page.href} className="text-primary hover:underline text-lg">
                        {page.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} translations={t} />
    </>
  )
}
