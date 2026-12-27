import { monthlyRange } from "@/lib/fees"
import { ADDRESS, CONTACT } from "@/lib/constants"
import { getTranslations, type Locale } from "@/lib/i18n"
import { defaultLocale, origin, pathFor } from "@/lib/public-paths"

type GymPage = "home" | "schedule" | "contact" | "prices"

// La empresa es la misma en ambos idiomas. Las horas de sala y de recepción
// no son intercambiables, así que no declaramos un horario general.
export function GymData({ locale, page }: { locale: Locale; page: GymPage }) {
  const pageUrl = origin + pathFor(page, locale)
  const gymId = origin + "/#gimnas"
  const t = getTranslations(locale)
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ExerciseGym",
        "@id": gymId,
        name: t.hero.title,
        // "/" redirige: se declara la portada canónica, igual en los dos idiomas.
        url: origin + pathFor("home", defaultLocale),
        logo: origin + "/images/opt/logo-quadrat.png",
        image: origin + "/images/opt/sala-musculacion-pesas-discos-barras-gym-robert-parets.avif",
        address: { "@type": "PostalAddress", ...ADDRESS },
        telephone: CONTACT.PHONE_MAIN.replace(/\s/g, ""),
        email: CONTACT.EMAIL,
        priceRange: monthlyRange(locale),
        hasMap: CONTACT.GOOGLE_MAPS_URL,
      },
      {
        "@type": page === "contact" ? "ContactPage" : "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        inLanguage: locale,
        name: page === "home" ? t.hero.title : t.nav[page],
        about: { "@id": gymId },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
