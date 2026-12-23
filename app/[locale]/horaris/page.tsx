import { FeeSummary } from "@/components/fee-summary"
import { GymData } from "@/components/gym-data"
import { metadataFor } from "@/lib/page-metadata"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ScheduleTable } from "@/components/schedule-table"
import { HolidayHours } from "@/components/holiday-hours"
import { getTranslations, type Locale } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Phone, MapPin } from "lucide-react"
import { CONTACT, SCHEDULE } from "@/lib/constants"
import { use } from "react"

export const generateMetadata = metadataFor("schedule")

export default function SchedulePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = use(params)
  const t = getTranslations(locale)
  const { weekdays, saturday } = SCHEDULE.sala

  return (
    <>
      <Header locale={locale} nav={t.nav} />
      <main>
        <GymData locale={locale} page="schedule" />
        {/* Hero Section */}
        <section className="relative py-20 bg-neutral text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6">{t.schedule.title}</h1>
              <p className="text-base md:text-lg lg:text-xl text-white/80 leading-relaxed">
                {locale === "ca"
                  ? `La sala de musculació i cardio del Gimnàs Robert obre de dilluns a divendres de ${weekdays.open} a ${weekdays.close} h i els dissabtes de ${saturday.open} a ${saturday.close} h. Els diumenges està tancada.`
                  : `La sala de musculación y cardio de Gimnàs Robert abre de lunes a viernes de ${weekdays.open} a ${weekdays.close} h y los sábados de ${saturday.open} a ${saturday.close} h. Los domingos está cerrada.`}
              </p>
            </div>
          </div>
        </section>

        {/* Schedule Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <HolidayHours locale={locale} className="mb-8" />
              <ScheduleTable locale={locale} schedule={t.schedule} />

              {/* Additional Info */}
              <div className="mt-12 bg-secondary p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4 text-neutral">
                  {locale === "ca" ? "Informació addicional" : "Información adicional"}
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      {locale === "ca"
                        ? "La recepció atén de dilluns a divendres de 9:00 h a 14:00 h i de 17:00 h a 21:45 h."
                        : "La recepción atiende de lunes a viernes de 9:00 h a 14:00 h y de 17:00 h a 21:45 h."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      {locale === "ca"
                        ? "Els horaris poden variar durant festius i períodes especials."
                        : "Los horarios pueden variar durante festivos y períodos especiales."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      {locale === "ca"
                        ? "Per a més informació sobre les classes, contacta amb nosaltres."
                        : "Para más información sobre las clases, contáctanos."}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <FeeSummary locale={locale} />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {locale === "ca" ? "Tens alguna pregunta?" : "¿Tienes alguna pregunta?"}
            </h2>
            <p className="text-xl mb-8 text-white max-w-2xl mx-auto">
              {locale === "ca"
                ? "Contacta amb nosaltres per més informació sobre horaris i disponibilitat."
                : "Contáctanos para más información sobre horarios y disponibilidad."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="text-lg px-8">
                <Link href={`/${locale}/${locale === "ca" ? "contacte" : "contacto"}`}>
                  <Phone className="mr-2 h-5 w-5" />
                  {t.contact.title}
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8 bg-transparent"
              >
                <a href={CONTACT.GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
                  <MapPin className="mr-2 h-5 w-5" />
                  {locale === "ca" ? "Com arribar" : "Cómo llegar"}
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} translations={t} />
      <WhatsAppButton label={t.whatsapp_button} />
    </>
  )
}
