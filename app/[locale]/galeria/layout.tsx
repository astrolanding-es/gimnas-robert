import type { ReactNode } from "react"
import { metadataFor } from "@/lib/page-metadata"

// La galería usa filtros de cliente. Los metadatos se generan en el servidor.
export const generateMetadata = metadataFor("gallery")

export default function GalleryLayout({ children }: { children: ReactNode }) {
  return children
}
