'use client'

export default function Page() {
  return (
    <main>
      <h1>Bad Date/random example</h1>
      <p>Rendered at: {new Date().toLocaleString()}</p>
      <p>Random value: {Math.random()}</p>
    </main>
  )
}
