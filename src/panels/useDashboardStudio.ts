import { useState } from 'react'
import { useHistory } from '../hooks/useHistory'
import type { DashboardStudioProps, Layout, Panel } from './types'

export function useDashboardStudio(props: DashboardStudioProps) {
  const { onExport } = props
  const h = useHistory<Layout>(props, { panels: [], minutes: 60 })
  const [draft, set] = useState<Panel>()
  const { panels, minutes } = h.present
  function save(panel: Panel) {
    h.commit({ ...h.present, panels: panels.map((p) => (p.id === panel.id ? panel : p)) })
    set(undefined)
  }
  function move(from: number, to: number) {
    if (from < 0 || to < 0 || to >= panels.length || from === to || draft) return
    const next = [...panels]
    next.splice(to, 0, ...next.splice(from, 1))
    h.commit({ ...h.present, panels: next })
  }
  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (
      draft ||
      e.defaultPrevented ||
      e.target instanceof HTMLInputElement ||
      e.target instanceof HTMLTextAreaElement ||
      (e.target instanceof HTMLElement && e.target.isContentEditable)
    )
      return
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault()
      if (e.shiftKey) h.redo()
      else h.undo()
    }
  }
  const changeMinutes = (e: React.ChangeEvent<HTMLSelectElement>) =>
    h.commit({ ...h.present, minutes: Number(e.target.value) })
  const exportDashboard = () =>
    onExport?.({
      name: 'dashboard.json',
      type: 'application/json',
      content: JSON.stringify(h.present),
    })
  const dragStart = (panel: Panel) => (e: React.DragEvent<HTMLElement>) =>
    e.dataTransfer.setData('application/x-panel-id', panel.id)
  const dragOver = (e: React.DragEvent<HTMLElement>) => e.preventDefault()
  const drop = (i: number) => (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault()
    move(
      panels.findIndex((p) => p.id === e.dataTransfer.getData('application/x-panel-id')),
      i,
    )
  }
  const editTitle = (e: React.ChangeEvent<HTMLInputElement>) =>
    draft && set({ ...draft, title: e.target.value })
  const editColor = (e: React.ChangeEvent<HTMLInputElement>) =>
    draft && set({ ...draft, color: e.target.value })
  const saveDraft = () => draft && save({ ...draft, title: draft.title.trim() })
  const toggleVisibility = (panel: Panel) => save({ ...panel, hidden: !panel.hidden })
  const toggleWidth = (panel: Panel) => save({ ...panel, wide: !panel.wide })
  const toggleHeight = (panel: Panel) => save({ ...panel, tall: !panel.tall })
  const invalid =
    !Number.isFinite(minutes) ||
    minutes <= 0 ||
    panels.some((p) => !p.title.trim() || !p.id) ||
    new Set(panels.map((p) => p.id)).size !== panels.length
  return {
    invalid,
    periods: [...new Set([15, 60, 360, minutes])],
    h,
    draft,
    set,
    panels,
    minutes,
    move,
    onKeyDown,
    changeMinutes,
    exportDashboard,
    dragStart,
    dragOver,
    drop,
    editTitle,
    editColor,
    saveDraft,
    toggleVisibility,
    toggleWidth,
    toggleHeight,
  }
}
