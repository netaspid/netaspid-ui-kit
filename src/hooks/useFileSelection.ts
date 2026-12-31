import { useState, type ChangeEvent } from 'react'

/** Start a fresh picker after import, including when the same file is chosen again. */
export function useFileSelection(accept: (files: File[]) => void) {
  const [picker, setPicker] = useState({ key: 0, autoFocus: false })
  function onChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    if (!input.files?.length) return
    const autoFocus = input.ownerDocument.activeElement === input
    accept(Array.from(input.files))
    setPicker({ key: picker.key + 1, autoFocus })
  }
  return { ...picker, onChange }
}
