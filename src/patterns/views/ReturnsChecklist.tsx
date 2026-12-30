import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsChecklistProps = CompositionProps

const definition = {
  name: 'ReturnsChecklist',
  group: 'app-returns',
  title: 'Completeness check | Reverse logistics',
  preset: ['quality'],
} as const

export function ReturnsChecklistView(props: ReturnsChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
