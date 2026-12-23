export const ADDRESS = {
  streetAddress: "C/ Sant Jordi Nº 10",
  postalCode: "08150",
  addressLocality: "Parets del Vallès",
  addressRegion: "Barcelona",
  addressCountry: "ES",
} as const

export const CONTACT = {
  ADDRESS: `${ADDRESS.streetAddress}, ${ADDRESS.postalCode} ${ADDRESS.addressLocality}, ${ADDRESS.addressRegion}`,
  PHONE_MAIN: "+34 935 624 934",
  PHONE_MOBILE: "+34 615 687 473",
  WHATSAPP_URL: "https://wa.me/34615687473",
  EMAIL: "gymrobert@gmail.com",
  GOOGLE_MAPS_URL:
    "https://www.google.com/maps/search/?api=1&query=C%2F+Sant+Jordi+N%C2%BA+10%2C+08150+Parets+del+Vall%C3%A8s%2C+Barcelona",
} as const

export const SCHEDULE = {
  sala: {
    weekdays: { open: "5:00", close: "22:00" },
    saturday: { open: "6:30", close: "13:00" },
  },
  juniors: {
    time: { start: "17:30", end: "18:45" },
  },
  seniors: {
    time: { start: "18:45", end: "20:00" },
  },
} as const

// Horaris de Nadal 2026-2027 (cartell del gimnàs). La web deixa de mostrar-los a partir de `until`.
export const HOLIDAY_HOURS = {
  until: "2027-01-03T00:00:00+01:00",
  days: [
    { ca: ["Dijous 24 de desembre", "Obert fins a les 16:00"], es: ["Jueves 24 de diciembre", "Abierto hasta las 16:00"] },
    { ca: ["Divendres 25 i dissabte 26", "Tancat"], es: ["Viernes 25 y sábado 26", "Cerrado"] },
    { ca: ["Dijous 31 de desembre", "Obert fins a les 16:00"], es: ["Jueves 31 de diciembre", "Abierto hasta las 16:00"] },
    { ca: ["Divendres 1 de gener", "Tancat"], es: ["Viernes 1 de enero", "Cerrado"] },
    {
      ca: ["Dissabte 2 de gener", `Horari habitual: ${SCHEDULE.sala.saturday.open} - ${SCHEDULE.sala.saturday.close}`],
      es: ["Sábado 2 de enero", `Horario habitual: ${SCHEDULE.sala.saturday.open} - ${SCHEDULE.sala.saturday.close}`],
    },
  ],
} as const
