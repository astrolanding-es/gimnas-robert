import type { Metadata } from "next"
import { getTranslations, type Locale } from "@/lib/i18n"
import { localizedUrls, type PageKey } from "@/lib/public-paths"

const descriptions: Record<PageKey, Record<Locale, string>> = {
  home: {
    ca: "Gimnàs Robert a Parets del Vallès des de 1989. Consulta els horaris i els preus de la sala de musculació, el cardio i les classes de kickboxing.",
    es: "Gimnàs Robert en Parets del Vallès desde 1989. Consulta los horarios y precios de la sala de musculación, el cardio y las clases de kickboxing.",
  },
  about: {
    ca: "Coneix la història del Gimnàs Robert, que va obrir a Parets del Vallès el 1989, i descobreix les sales d’entrenament i el tatami.",
    es: "Conoce la historia de Gimnàs Robert, que abrió en Parets del Vallès en 1989, y descubre las salas de entrenamiento y el tatami.",
  },
  services: {
    ca: "Descobreix els serveis del Gimnàs Robert a Parets del Vallès, des de la sala de musculació i cardio fins al kickboxing i l’entrenament personal.",
    es: "Descubre los servicios de Gimnàs Robert en Parets del Vallès, desde la sala de musculación y cardio hasta el kickboxing y el entrenamiento personal.",
  },
  prices: {
    ca: "Consulta les quotes del Gimnàs Robert a Parets del Vallès, què inclou cada opció i les tarifes de kickboxing.",
    es: "Consulta las cuotas de Gimnàs Robert en Parets del Vallès, qué incluye cada opción y las tarifas de kickboxing.",
  },
  schedule: {
    ca: "Consulta quan obre la sala de musculació i cardio i a quina hora es fan les classes de kickboxing al Gimnàs Robert de Parets del Vallès.",
    es: "Consulta cuándo abre la sala de musculación y cardio y a qué hora se imparten las clases de kickboxing en Gimnàs Robert de Parets del Vallès.",
  },
  gallery: {
    ca: "Visita en imatges les instal·lacions i els espais d’entrenament del Gimnàs Robert a Parets del Vallès.",
    es: "Recorre en imágenes las instalaciones y los espacios de entrenamiento de Gimnàs Robert en Parets del Vallès.",
  },
  contact: {
    ca: "Troba el Gimnàs Robert al carrer de Sant Jordi, 10, a Parets del Vallès. Consulta el mapa i contacta per telèfon, correu o WhatsApp.",
    es: "Encuentra Gimnàs Robert en la calle de Sant Jordi, 10, en Parets del Vallès. Consulta el mapa y contacta por teléfono, correo o WhatsApp.",
  },
  legal_notice: {
    ca: "Consulta l’avís legal i les condicions d’ús del web del Gimnàs Robert de Parets del Vallès.",
    es: "Consulta el aviso legal y las condiciones de uso del sitio web de Gimnàs Robert en Parets del Vallès.",
  },
  privacy: {
    ca: "Consulta la política de privacitat i la informació sobre el tractament de dades personals al web del Gimnàs Robert.",
    es: "Consulta la política de privacidad y la información sobre el tratamiento de datos personales en la web de Gimnàs Robert.",
  },
  accessibility: {
    ca: "Consulta la informació d’accessibilitat del lloc web del Gimnàs Robert de Parets del Vallès.",
    es: "Consulta la información de accesibilidad del sitio web de Gimnàs Robert en Parets del Vallès.",
  },
  sitemap: {
    ca: "Accedeix a les pàgines del Gimnàs Robert amb els serveis, les tarifes, els horaris, la galeria i les dades de contacte.",
    es: "Accede a las páginas de Gimnàs Robert con los servicios, las tarifas, los horarios, la galería y los datos de contacto.",
  },
}

export function metadataFor(page: PageKey) {
  return async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
    const { locale } = await params
    const t = getTranslations(locale)
    const urls = localizedUrls(page)
    const labels = { ...t.nav, ...t.footer }
    const title = page === "home"
      ? `Gimnàs Robert - ${t.hero.subtitle}`
      : `${labels[page]} | Gimnàs Robert · Parets del Vallès`
    const description = descriptions[page][locale]
    return {
      title,
      description,
      alternates: { canonical: urls[locale], languages: urls },
      openGraph: {
        type: "website",
        url: urls[locale],
        title,
        description,
        locale: locale === "ca" ? "ca_ES" : "es_ES",
        alternateLocale: locale === "ca" ? "es_ES" : "ca_ES",
        siteName: "Gimnàs Robert",
        images: [{ url: "/images/opt/logo-quadrat.png", width: 512, height: 512, alt: "Gimnàs Robert" }],
      },
    }
  }
}
