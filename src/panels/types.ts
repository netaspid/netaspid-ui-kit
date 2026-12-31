import type { ReactNode } from 'react'
import type { ChartProps } from '../charts/types'
import type { Editable } from '../hooks/types'
import type { ExportFile } from '../records/types'
import type { styles, themes } from './workspace'

export interface Panel {
  id: string
  title: string
  color?: string
  wide?: boolean
  tall?: boolean
  hidden?: boolean
}

export interface Layout {
  panels: readonly Panel[]
  minutes: number
}

export type DashboardStudioProps = Editable<Layout> & {
  label: string
  renderPanel: (panel: Panel, minutes: number) => ReactNode
  onExport?: (file: ExportFile) => void
}

export type ResizablePaneProps = Editable<number> & { label: string; left: ReactNode; right: ReactNode }

export interface Appearance {
  title: string
  color: string
}

export type PanelEditorProps = Editable<Appearance> & { label: string }

export type PreferencesIOProps = {
  value: Appearance
  onChange: (settings: Appearance) => void
  onExport: (file: ExportFile) => void
}

export type TerminalProps = {
  label: string
  execute: (command: string, signal: AbortSignal) => Promise<string>
}

export interface GridPanel {
  id: string
  title: string
  content: ReactNode
}

export type DashboardGridProps = Editable<readonly string[]> & { label: string; panels: readonly GridPanel[] }

export type SharedCursorProps = Editable<number> & {
  charts: readonly Omit<ChartProps, keyof Editable<number>>[]
}

export interface Profile {
  id: string
  name: string
  style: (typeof styles)[number]
  theme: (typeof themes)[number]
  accent: string
  size: number
  radius: number
  height: number
  locked: boolean
  detail: boolean
  keys: string
}

export type SettingProps = {
  label: string
  value: string | number
  options: readonly (string | number)[]
  change: (v: string) => void
}

export type WorkspaceStudioProps = Editable<readonly Profile[]> & {
  label: string
  onExport?: (file: ExportFile) => void
}
