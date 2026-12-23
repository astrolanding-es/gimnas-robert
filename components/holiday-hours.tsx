"use client"
import { useEffect, useState } from "react"
import { Snowflake, Sparkles, TreePine } from "lucide-react"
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
      className={`relative overflow-hidden bg-white text-neutral border-2 border-primary rounded-lg shadow-xl text-left ${className}`}
    >
      {/* Capçalera de postal: vermell de la marca amb neu */}
      <div className="relative overflow-hidden bg-primary text-white px-6 py-5 md:px-8 md:py-6">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle,rgb(255_255_255/0.35)_1.5px,transparent_2px)] bg-[length:18px_18px]"
        />
        <Snowflake
          aria-hidden="true"
          className="absolute -right-5 -top-5 h-28 w-28 text-white/20 motion-safe:animate-[spin_24s_linear_infinite]"
        />
        <Snowflake
          aria-hidden="true"
          className="absolute right-24 bottom-1 h-8 w-8 text-white/30 motion-safe:animate-[spin_16s_linear_infinite_reverse]"
        />
        <div className="relative flex items-center gap-3">
          <div className="bg-white text-primary p-2 rounded-full shadow-md">
            <TreePine className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-white">
              <Sparkles className="h-3.5 w-3.5 motion-safe:animate-pulse" aria-hidden="true" />
              {locale === "ca" ? "Bones festes" : "Felices fiestas"}
            </p>
            <h2 id="horaris-nadal" className="text-xl md:text-2xl font-bold">
              {locale === "ca" ? "Horaris de Nadal" : "Horarios de Navidad"}
            </h2>
          </div>
        </div>
      </div>
      {/* Cinta de bastó de caramel */}
      <div
        aria-hidden="true"
        className="h-2.5 bg-[repeating-linear-gradient(135deg,var(--color-primary)_0_10px,#fff_10px_20px)]"
      />
      <Snowflake
        aria-hidden="true"
        className="pointer-events-none absolute -left-6 -bottom-6 h-24 w-24 text-primary/[0.07]"
      />
      <div className="relative p-6 md:p-8 pt-4 md:pt-5">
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
      </div>
    </section>
  )
}
