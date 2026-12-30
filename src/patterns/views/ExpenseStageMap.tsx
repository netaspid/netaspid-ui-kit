import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseStageMapProps = CompositionProps

const definition = {
  name: 'ExpenseStageMap',
  group: 'app-expense',
  title: 'Transition matrix | Advance reports',
  preset: ['matrix'],
} as const

export function ExpenseStageMapView(props: ExpenseStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
