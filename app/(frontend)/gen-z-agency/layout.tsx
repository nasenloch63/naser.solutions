import type { ReactNode } from "react"
import { Inter, Space_Grotesk } from "next/font/google"
import { publicPageMetadata } from "@/lib/seo"

const sans = Inter({ subsets: ["latin"], variable: "--agency-sans" })
const display = Space_Grotesk({ subsets: ["latin"], variable: "--agency-display" })

export const metadata = publicPageMetadata("/gen-z-agency")
export const viewport = { themeColor: "#0a090c", colorScheme: "dark" }

export default function GenZAgencyLayout({ children }: { children: ReactNode }) {
  return <div className={[sans.variable, display.variable].join(" ")}>{children}</div>
}
