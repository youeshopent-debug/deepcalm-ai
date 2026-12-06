import type { ReactNode } from "react"
import "../globals.css"
import { WebsiteJsonLd, OrganizationJsonLd } from "@/components/JsonLd"

export const metadata = {
  metadataBase: new URL("https://deepcalm-ai.com"),
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Keep ownership verification without starting any ad requests. */}
        <meta name="google-adsense-account" content="ca-pub-9587418043365530" />
        <WebsiteJsonLd />
        <OrganizationJsonLd />
      </head>
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  )
}
