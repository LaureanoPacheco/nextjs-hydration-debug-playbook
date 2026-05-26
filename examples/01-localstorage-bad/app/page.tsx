'use client'

export default function Page() {
  // Bad: browser-only state is read during render.
  const theme = localStorage.getItem('theme') ?? 'system'

  return (
    <main>
      <h1>Bad localStorage example</h1>
      <p>Theme: {theme}</p>
    </main>
  )
}
