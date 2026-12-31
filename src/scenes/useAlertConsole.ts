import { useState } from 'react'
import { useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import type { AlertConsoleProps, Incident } from './types'

export function useAlertConsole(props: AlertConsoleProps) {
  const [alerts, change] = useValue<readonly Incident[]>(props, [])
  const [filter, set] = useState('')
  function update(item: Incident) {
    change(alerts.map((a) => (a.id === item.id ? item : a)))
  }
  const silence = (item: Incident) => (e: React.ChangeEvent<HTMLInputElement>) =>
    update({ ...item, silencedUntil: e.target.value })
  const acknowledge = (item: Incident) => update({ ...item, acknowledged: true })
  const toggleClosed = (item: Incident) => update({ ...item, closed: !item.closed })
  const { locale } = useLocale()
  const visible = alerts.filter((alert) =>
    alert.name.toLocaleLowerCase(locale).includes(filter.toLocaleLowerCase(locale)),
  )
  return { visible, filter, set, silence, acknowledge, toggleClosed }
}
