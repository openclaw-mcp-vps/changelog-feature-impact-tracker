import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Changelog Impact Tracker — Know Which Updates Actually Matter',
  description: 'Correlate product changelog entries with customer usage metrics to see which updates drive real engagement changes.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0e0d2893-3e23-4fab-a9da-4a85baa2fff1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
