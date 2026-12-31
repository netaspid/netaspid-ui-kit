import { useState } from 'react'
import { useFileSelection } from '../hooks/useFileSelection'
import { useHistory } from '../hooks/useHistory'
import { useRequest } from '../hooks/useRequest'
import type { Appearance, PanelEditorProps, PreferencesIOProps } from './types'

export function usePanelEditor(props: PanelEditorProps) {
  const { label } = props
  const h = useHistory(props, { title: label, color: '#145BFA' })
  const [draft, set] = useState<Appearance>()
  const current = draft ?? h.present
  const editTitle = (e: React.ChangeEvent<HTMLInputElement>) => set({ ...current, title: e.target.value })
  const editColor = (e: React.ChangeEvent<HTMLInputElement>) => set({ ...current, color: e.target.value })
  const save = () => {
    h.commit(current)
    set(undefined)
  }
  return { h, draft, set, current, editTitle, editColor, save }
}

export function usePreferencesIO({ value, onChange, onExport }: PreferencesIOProps) {
  const { status, submit } = useRequest<File>(async (file, signal) => {
    const data: unknown = JSON.parse(await file.text())
    if (
      !data ||
      typeof data !== 'object' ||
      !('title' in data) ||
      typeof data.title !== 'string' ||
      !('color' in data) ||
      typeof data.color !== 'string' ||
      !/^#[0-9a-f]{6}$/i.test(data.color)
    )
      throw new Error()
    if (!signal.aborted) onChange({ title: data.title, color: data.color })
  })
  const picker = useFileSelection(([file]) => void submit(file))
  const exportSettings = () =>
    onExport({ name: 'settings.json', content: JSON.stringify(value), type: 'application/json' })
  return { status, picker, exportSettings }
}
