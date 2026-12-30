import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Designing. Supply a profile with three objects and three stages. */
export type DesignChecklistProps = CompositionProps

const definition = {
  name: 'DesignChecklist',
  group: 'app-design',
  title: 'Completeness check | Designing',
  preset: ['quality'],
} as const

export function DesignChecklistView(props: DesignChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
