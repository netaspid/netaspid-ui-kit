import { useEffect, useId, useRef } from 'react'
import type { Choices } from '../controls/types'
import { useValue } from '../hooks/useValue'
import type { DialogProps } from './types'

export function useModal(props: DialogProps) {
  const [open, change] = useValue(props, false)
  const ref = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const id = useId()
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) {
      dialog.close()
      trigger.current?.focus()
    }
    return () => {
      if (dialog.open) {
        dialog.close()
        trigger.current?.focus()
      }
    }
  }, [open])
  const cancel = (e: React.SyntheticEvent<HTMLDialogElement, Event>) => {
    e.preventDefault()
    change(false)
  }
  return { open, change, ref, trigger, id, cancel }
}

export function useCommandPalette(props: Choices) {
  const [open, change] = useValue<boolean>({}, false)
  useEffect(() => {
    function handle(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        change(true)
      }
    }
    document.addEventListener('keydown', handle)
    return () => document.removeEventListener('keydown', handle)
  }, [change])
  const select = (command: string) => {
    props.onChange?.(command)
    change(false)
  }
  return { open, change, select }
}
