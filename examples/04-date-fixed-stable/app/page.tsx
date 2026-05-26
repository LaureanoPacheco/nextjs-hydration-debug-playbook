import { LocalTime } from './local-time'

export default function Page() {
  const renderedAt = new Date().toISOString()

  return (
    <main>
      <h1>Fixed Date example</h1>
      <p>Stable ISO timestamp:</p>
      <LocalTime iso={renderedAt} />
    </main>
  )
}
