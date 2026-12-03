import { useEffect, useState } from 'react'

const istFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour12: false,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})

export default function IstClock() {
  const [clock, setClock] = useState('--:--:--')

  useEffect(() => {
    const tick = () => setClock(istFormatter.format(new Date()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <time className="hero-meta__clock mono" aria-label="Current India Standard Time">
      {clock}
    </time>
  )
}
