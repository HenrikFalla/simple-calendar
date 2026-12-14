import { useEffect, useState } from 'react'

export function Clock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <span>
      {now.toLocaleTimeString('nb-NO', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Europe/Oslo',
      })}
    </span>
  )
}
