import type { ReactNode } from 'react'
import type { IconName } from '../base/icons/iconNames'
import type { Bounds } from '../controls/types'
import type { Editable } from '../hooks/types'
import type { ExportFile } from '../records/types'
import type { useSelection } from './useSelection'

export interface DomainRecord {
  id: string
  name: string
  stage?: string
  amount?: number
  owner?: string
  relatedId?: string
  measurements?: readonly number[]
  forecast?: readonly number[]
  events?: readonly { time: string; label: string }[]
  proposed?: number
}

export interface DomainProfile {
  code: string
  name: string
  type: 'slots' | 'delivery' | 'flow' | 'review' | 'quota' | 'watch'
  stages: readonly string[]
  measure: string
  unit: string
  verb: string
  ic?: IconName
  base?: number
  names?: readonly string[]
  records?: readonly DomainRecord[]
  owners?: readonly string[]
  slots?: readonly string[]
}

export interface ControlState<T = string> {
  activeId: string
  detail: T
}

export interface DomainPatternProps<T = string> extends Editable<ControlState<T>> {
  profile: DomainProfile
  initialState?: Partial<ControlState<T>>
  label?: string
}

export interface WorkflowState {
  records: readonly DomainRecord[]
  reservations: ReadonlyMap<string, string>
  log: readonly string[]
}

/** @deprecated Use the editable value type of the specific component. */
export type PatternProps<T = string> = Editable<T>

export type TextPatternProps = DomainPatternProps<string>

export type ReportMode = 'records' | 'stages' | 'values'
export interface Nested<T = string> extends DomainPatternProps<T> {
  options?: readonly string[]
  onNavigate?: (destination: string) => void
}

export type NestedListProps = Nested<readonly string[]>

export type NestedNumberProps = Nested<number>

export type NestedToggleProps = Nested<boolean>

export type RangeSliderProps = Nested<Bounds>

export type TogglePatternProps = DomainPatternProps<boolean>

export type NumberPatternProps = DomainPatternProps<number>

export type ValueFieldProps = DomainPatternProps<number | null>

export type RuleProps = DomainPatternProps<{ limit: number; maximum: boolean }>

export type ChoicesProps = { model: Selection<readonly string[]> }

export type BatchProps = DomainPatternProps<readonly string[]> & {
  onApply?: (ids: readonly string[]) => void
}

export type SelectionPatternProps = DomainPatternProps<readonly string[]>

export type ReportProps = DomainPatternProps<ReportMode> & { onExport?: (file: ExportFile) => void }

export type TransferProps = DomainPatternProps & { onTransfer?: (id: string, owner: string) => void }

export type Selection<T> = ReturnType<typeof useSelection<T>>

export type SubjectProps<T> = {
  model: Selection<T>
  title: string
  children: (record: DomainRecord) => ReactNode
  navigate?: (target: string) => void
  keepDetail?: boolean
}

export type OptionsProps = {
  items: readonly string[]
  value: string
  label: string
  onChange: (choice: string) => void
}

export type NestedTextProps = Nested<string>
