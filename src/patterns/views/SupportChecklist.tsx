import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Support. Supply a profile with three objects and three stages. */
export type SupportChecklistProps = CompositionProps

const definition = {
  name: 'SupportChecklist',
  group: 'app-support',
  title: 'Completeness check | Support',
  preset: ['quality'],
} as const

export function SupportChecklistView(props: SupportChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
