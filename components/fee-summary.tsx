import Link from "next/link"
import type { Locale } from "@/lib/i18n"
import { monthlyRange } from "@/lib/fees"
import { pathFor } from "@/lib/public-paths"

export function FeeSummary({ locale }: { locale: Locale }) {
  return (
    <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-neutral">
      {monthlyRange(locale)}.{" "}
      <Link href={pathFor("prices", locale)} className="font-semibold underline underline-offset-4 hover:text-primary">
        {locale === "ca"
          ? "Consulta el primer mes, els abonaments i la llicència obligatòria de boxa i kickboxing."
          : "Consulta el primer mes, los abonos y la licencia obligatoria de boxeo y kickboxing."}
      </Link>
    </p>
  )
}
