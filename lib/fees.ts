import type { Locale } from "./i18n"

// Solo cuotas ordinarias mensuales. El primer mes, los abonos y la
// licencia de combate tienen conceptos o periodos de facturación distintos.
export const monthlyFees = {
  salaChicas: 39,
  salaChicos: 45,
  kickBoxing: 46,
  kickBoxingAndGym: 55,
} as const

export function monthlyRange(locale: Locale) {
  const values = Object.values(monthlyFees)
  const range = `${Math.min(...values)}–${Math.max(...values)} €/mes`
  return locale === "ca"
    ? `Quotes mensuals de ${range} segons la modalitat`
    : `Cuotas mensuales de ${range} según la modalidad`
}
