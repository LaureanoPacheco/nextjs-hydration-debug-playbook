'use client'

export default function BrowserOnlyWidget() {
  return (
    <section>
      {/* hydration-audit-ignore-next-line browser-api-window -- rendered only through dynamic(..., { ssr: false }) */}
      <p>Current viewport width: {window.innerWidth}px</p>
    </section>
  )
}
