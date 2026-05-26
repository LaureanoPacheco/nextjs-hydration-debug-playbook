import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hydration example',
  description: 'Minimal Next.js hydration mismatch example',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
