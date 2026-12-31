import type { ReactNode } from 'react'
import type { IconName } from '../base/icons/iconNames'
import type { fields } from './model'
import type { useRecords } from './useRecords'

export interface GridRecord {
  id: string
  name: string
  stage: number
  owner: number
  amount: number
  pct: number
  date: number
  ic?: IconName
  parentId?: string
}

export type Column = (typeof fields)[number]

export interface SortKey {
  column: Column
  direction: 'asc' | 'desc'
}

export interface Rule {
  column: Column
  operator: 'contains' | 'equals' | 'greater' | 'less'
  value: string
}

export interface GridState {
  selectedIds: readonly string[]
  activeId?: string
  query: string
  page: number
  sort: readonly SortKey[]
  columns: readonly Column[]
  filters: readonly Rule[]
  pinnedIds: readonly string[]
}

export interface ExportFile {
  name: string
  type: string
  content: string
}

export interface Edit {
  before: GridRecord
  after: GridRecord
}

export interface RecordsProps {
  rows?: readonly GridRecord[]
  initialState?: Partial<GridState>
  value?: GridState
  onChange?: (state: GridState) => void
  onEdit?: (edit: Edit) => void
  onDelete?: (ids: readonly string[]) => void
  onExport?: (file: ExportFile) => void
  pageSize?: number
  label?: string
  currency?: string
  owners?: readonly string[]
  stages?: readonly string[]
  history?: readonly Edit[]
}

export type Records = ReturnType<typeof useRecords>

export type CollectionProps = {
  model: Records
  title: string
  children: ReactNode
  tools?: ReactNode
}

export type RowProps = { model: Records; row: GridRecord }

export type TableProps = {
  model: Records
  rows?: readonly GridRecord[]
  extra?: (row: GridRecord) => ReactNode
  cell?: (row: GridRecord, column: Column) => ReactNode
}

export type ImportMappingProps = RecordsProps & { onMap?: (columns: ReadonlyMap<string, string>) => void }
