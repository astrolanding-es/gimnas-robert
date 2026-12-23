"use client"
import { useEffect, useState } from "react"
import { CalendarDays } from "lucide-react"
import { HOLIDAY_HOURS } from "@/lib/constants"
import type { Locale } from "@/lib/i18n"

export function HolidayHours({ locale, className = "" }: { locale: Locale; className?: string }) {
  const [over, setOver] = useState(false)
  // En el navegador, para que el aviso desaparezca aunque la página venga de caché.
  useEffect(() => setOver(new Date() >= new Date(HOLIDAY_HOURS.until)), [])
  if (over) return null

  return (
    <section
      aria-labelledby="horaris-nadal"
      className={`bg-white text-neutral border-2 border-primary rounded-lg p-6 md:p-8 shadow-xl text-left ${className}`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-primary/10 p-2 rounded-lg">
          <CalendarDays className="h-6 w-6 text-primary" aria-hidden="true" />
        </div>
        <h2 id="horaris-nadal" className="text-xl md:text-2xl font-bold">
          {locale === "ca" ? "Horaris de Nadal" : "Horarios de Navidad"}
        </h2>
      </div>
      <dl className="divide-y divide-gray-200">
        {HOLIDAY_HOURS.days.map((row) => {
          const [day, hours] = row[locale]
          return (
            <div key={day} className="flex flex-col sm:flex-row sm:justify-between gap-1 py-3">
              <dt className="text-muted-foreground">{day}</dt>
              <dd className="font-semibold">{hours}</dd>
            </div>
          )
        })}
      </dl>
      <p className="mt-4 text-sm text-muted-foreground">
        {locale === "ca" ? "La resta de dies, horari habitual." : "El resto de días, horario habitual."}
      </p>
    </section>
  )
}
