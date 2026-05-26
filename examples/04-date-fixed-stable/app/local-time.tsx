'use client'

import { useEffect, useState } from 'react'

export function LocalTime({ iso }: { iso: string }) {
  const [label, setLabel] = useState(iso)

  useEffect(() => {
    setLabel(new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso)))
  }, [iso])

  return <time dateTime={iso}>{label}</time>
}
