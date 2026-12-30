import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Advance reports. Supply a profile with three objects and three stages. */
export type ExpenseRelationProps = CompositionProps

const definition = {
  name: 'ExpenseRelation',
  group: 'app-expense',
  title: 'Related item | Advance reports',
  preset: ['relation'],
} as const

export function ExpenseRelationView(props: ExpenseRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
