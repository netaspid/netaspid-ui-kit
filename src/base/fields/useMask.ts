import { useLayoutEffect, useRef, useState, type ChangeEvent } from 'react'
import { useResetRef } from '../../hooks/useFormReset'
import { useValue } from '../../hooks/useValue'
import type { MaskProps } from './types'

function formatWWN(value: string) {
  const digits = value
    .replace(/[^0-9a-f]/gi, '')
    .toUpperCase()
    .slice(0, 16)
  return digits.match(/.{1,2}/g)?.join(':') ?? ''
}

export function useMask({ value, defaultValue, onChange, ref, ...input }: MaskProps) {
  const [text, change, reset] = useValue({ value, defaultValue }, '')
  const inputRef = useResetRef(ref, reset)
  const active = useRef<HTMLInputElement>(null)
  const [selection, setSelection] = useState<{ caret: number }>()
  useLayoutEffect(() => {
    if (selection) active.current?.setSelectionRange(selection.caret, selection.caret)
  }, [selection])
  function edit(event: ChangeEvent<HTMLInputElement>) {
    const node = event.currentTarget
    const next = formatWWN(node.value)
    const caret = formatWWN(node.value.slice(0, node.selectionStart ?? 0)).length
    active.current = node
    setSelection({ caret })
    change(next)
    onChange?.(next)
  }
  return { ...input, ref: inputRef, value: formatWWN(text), onChange: edit }
}
