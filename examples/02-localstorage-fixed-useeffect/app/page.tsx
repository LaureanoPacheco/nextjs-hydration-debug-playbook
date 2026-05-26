'use client'

import { useEffect, useState } from 'react'

export default function Page() {
  const [theme, setTheme] = useState('system')

  useEffect(() => {
    setTheme(localStorage.getItem('theme') ?? 'system')
  }, [])

  return (
    <main>
      <h1>Fixed localStorage example</h1>
      <p>Theme: {theme}</p>
    </main>
  )
}
