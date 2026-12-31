import { useCallback, useEffect, useRef, type Ref, type RefObject } from 'react'

export function useFormReset(element: RefObject<HTMLElement | null>, reset: () => void) {
  useEffect(() => {
    const form = element.current?.closest('form')
    const onReset = (event: Event) =>
      queueMicrotask(() => {
        if (!event.defaultPrevented && element.current) reset()
      })
    form?.addEventListener('reset', onReset)
    return () => form?.removeEventListener('reset', onReset)
  }, [element, reset])
}

/** Keep a native reset listener while preserving a caller's React 19 ref. */
export function useResetRef<T extends HTMLElement>(ref: Ref<T> | undefined, reset: () => void) {
  const local = useRef<T | null>(null)
  useFormReset(local, reset)
  return useCallback(
    (node: T | null) => {
      local.current = node
      if (typeof ref === 'function') {
        const dispose = ref(node)
        return () => {
          local.current = null
          if (typeof dispose === 'function') dispose()
          else ref(null)
        }
      }
      if (ref) ref.current = node
      return () => {
        local.current = null
        if (ref) ref.current = null
      }
    },
    [ref],
  )
}
