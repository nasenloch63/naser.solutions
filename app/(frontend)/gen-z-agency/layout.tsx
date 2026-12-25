import type { ReactNode } from "react"
import { publicPageMetadata } from "@/lib/seo"

export const metadata = publicPageMetadata("/gen-z-agency")

export default function GenZAgencyLayout({ children }: { children: ReactNode }) {
  return children
}
