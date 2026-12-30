import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Development of software. Supply a profile with three objects and three stages. */
export type DevChecklistProps = CompositionProps

const definition = {
  name: 'DevChecklist',
  group: 'app-dev',
  title: 'Completeness check | Development of software',
  preset: ['quality'],
} as const

export function DevChecklistView(props: DevChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
