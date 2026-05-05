import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cloud Cost Shock Preventer — Stop Surprise Cloud Bills',
  description: 'Real-time cloud spend monitoring with predictive alerts before bills shock you. Connect AWS, GCP, Azure and get notified before costs spiral out of control.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7391e6e5-602f-43d8-bccd-b3f77e5505de"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
