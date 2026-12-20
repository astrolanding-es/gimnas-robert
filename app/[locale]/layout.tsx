import type { ReactNode } from "react"
import { notFound } from "next/navigation"
import { languages } from "@/lib/public-paths"

// Evita que una ruta desconocida o un archivo inexistente devuelva la portada.
export const dynamicParams = false
export function generateStaticParams() {
  return languages.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  params,
  children,
}: {
  params: Promise<{ locale: string }>
  children: ReactNode
}) {
  const { locale } = await params
  if (locale !== "ca" && locale !== "es") notFound()
  return children
}
