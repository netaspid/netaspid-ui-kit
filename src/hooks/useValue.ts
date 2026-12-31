import { useState } from 'react'
import type { Editable } from './types'

export function useValue<T, Next extends T = T>(
  { value, defaultValue, onChange }: Editable<T, Next>,
  fallback: T,
) {
  const [initial] = useState(() => (defaultValue === undefined ? fallback : defaultValue))
  const [local, setLocal] = useState(initial)
  const current = value === undefined ? local : value
  function update(next: Next) {
    if (Object.is(next, current)) return
    if (value === undefined) setLocal(next)
    onChange?.(next)
  }
  return [current, update, () => setLocal(initial)] as const
}

export function useToggle(props: Editable<boolean>, fallback = false) {
  const [active, change] = useValue(props, fallback)
  return [active, () => change(!active)] as const
}
