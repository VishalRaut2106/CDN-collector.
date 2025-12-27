import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata = {
  title: "CDN Collector - Find & Generate CDN Links",
  description: "Search and generate CDN links for popular CSS and JavaScript libraries. Quick access to Bootstrap, React, Vue, jQuery and more.",
  generator: "CDN Collector",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>{children}</body>
    </html>
  )
}
