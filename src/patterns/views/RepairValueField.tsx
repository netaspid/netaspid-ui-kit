import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairValueFieldProps = CompositionProps

const definition = {
  name: 'RepairValueField',
  group: 'app-repair',
  title: 'Baseline deviation | Repair of machinery',
  preset: ['unit'],
} as const

export function RepairValueFieldView(props: RepairValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
