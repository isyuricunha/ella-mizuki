'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'

const TIME_ZONE = 'America/Sao_Paulo'

/**
 * Real signal: the local hour at the infrastructure the site runs from,
 * rendered client-side so the server markup never disagrees with the clock.
 */
export function Clock({ className }: { className?: string }) {
  const t = useTranslations('hero')
  const [time, setTime] = useState('')

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      timeZone: TIME_ZONE,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
    const update = () => setTime(format.format(new Date()))
    update()
    const id = setInterval(update, 15_000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className={className} data-clock="" suppressHydrationWarning>
      {time ? t('clock', { time }) : ''}
    </span>
  )
}
