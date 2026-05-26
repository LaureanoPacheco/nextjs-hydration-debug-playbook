import dynamic from 'next/dynamic'

const BrowserOnlyWidget = dynamic(() => import('./widget'), {
  ssr: false,
  loading: () => <p>Loading browser-only widget…</p>,
})

export default function Page() {
  return (
    <main>
      <h1>No-SSR dynamic example</h1>
      <BrowserOnlyWidget />
    </main>
  )
}
