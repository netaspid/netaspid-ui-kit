import { useState } from 'react'
import { useFileSelection } from '../hooks/useFileSelection'
import { useValue } from '../hooks/useValue'
import type { FileDropProps, RepeaterProps, SignatureProps, TextField, TokensProps } from './types'

export function useTokens(props: TokensProps) {
  const { options = [] } = props
  const [items, change] = useValue<readonly string[]>(props, options)
  const [draft, set] = useState('')
  function add() {
    if (!draft.trim() || items.includes(draft.trim())) return
    change([...items, draft.trim()])
    set('')
  }
  const remove = (key: string) => change(items.filter((x) => x !== key))
  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      e.preventDefault()
      add()
    }
  }
  return { items, draft, set, add, remove, onKeyDown }
}

export function useRepeater(props: RepeaterProps) {
  const [items, change] = useValue<readonly string[]>(props, [''])
  const replace = (i: number) => (e: React.ChangeEvent<HTMLInputElement>) =>
    change(items.map((s, k) => (k === i ? e.target.value : s)))
  const remove = (i: number) => change(items.filter((_, k) => k !== i))
  const add = () => change([...items, ''])
  return { items, replace, remove, add }
}

export function useHotkey(props: TextField) {
  const [value, change] = useValue(props, '')
  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (['Tab', 'Control', 'Shift', 'Meta', 'Alt'].includes(e.key)) return
    e.preventDefault()
    change(
      e.key === 'Escape'
        ? ''
        : [e.ctrlKey && 'Ctrl', e.altKey && 'Alt', e.metaKey && 'Meta', e.shiftKey && 'Shift', e.key]
            .filter(Boolean)
            .join('+'),
    )
  }
  return { value, onKeyDown }
}

export function useFileDrop(props: FileDropProps) {
  const [items, change] = useValue<readonly File[]>(props, [])
  const dragOver = (e: React.DragEvent<HTMLElement>) => e.preventDefault()
  const drop = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault()
    if (!props.disabled) change([...items, ...Array.from(e.dataTransfer.files)])
  }
  const picker = useFileSelection((files) => change([...items, ...files]))
  const remove = (i: number) => change(items.filter((_, k) => k !== i))
  return { items, dragOver, drop, picker, remove }
}

export function useSignature(props: SignatureProps) {
  const [lines, change] = useValue<readonly string[]>(props, [])
  const [draft, set] = useState('')
  const [typed, type] = useState('')
  function point(e: React.PointerEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    return ((e.clientX - box.left) * 300) / box.width + ' ' + ((e.clientY - box.top) * 120) / box.height
  }
  const startStroke = (e: React.PointerEvent<SVGSVGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    set('M' + point(e))
  }
  const extendStroke = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draft) return
    const target = point(e)
    set((prev) => prev + ' L' + target)
  }
  const endStroke = () => {
    if (draft) change([...lines, draft])
    set('')
  }
  const clear = () => {
    change([])
    type('')
  }
  return {
    strokes: [...lines, draft].filter(Boolean),
    sign: () => change(['text:' + typed]),
    cancelStroke: () => set(''),
    typed,
    type,
    startStroke,
    extendStroke,
    endStroke,
    clear,
  }
}
