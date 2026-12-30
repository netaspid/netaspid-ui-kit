import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Insurance. Supply a profile with three objects and three stages. */
export type PolicyChecklistProps = CompositionProps

const definition = {
  name: 'PolicyChecklist',
  group: 'app-policy',
  title: 'Completeness check | Insurance',
  preset: ['quality'],
} as const

export function PolicyChecklistView(props: PolicyChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
