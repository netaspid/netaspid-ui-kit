import { useEffect, useRef, useState } from 'react'

export function useRequest<T>(action?: (data: T, signal: AbortSignal) => Promise<void> | void) {
  const pending = useRef<AbortController | null>(null)
  const [status, set] = useState<'idle' | 'pending' | 'success' | 'error'>('idle')
  useEffect(
    () => () => {
      pending.current?.abort()
      pending.current = null
    },
    [],
  )
  function cancel() {
    pending.current?.abort()
    pending.current = null
    set('idle')
  }
  async function submit(data: T) {
    if (!action || pending.current) return
    const request = new AbortController()
    pending.current = request
    set('pending')
    try {
      await action(data, request.signal)
      if (!request.signal.aborted) set('success')
    } catch {
      if (!request.signal.aborted) set('error')
    } finally {
      if (pending.current === request) pending.current = null
    }
  }
  return { status, submit, cancel }
}
