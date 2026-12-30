import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchChecklistProps = CompositionProps

const definition = {
  name: 'PitchChecklist',
  group: 'app-pitch',
  title: 'Completeness check | Advertising agency',
  preset: ['quality'],
} as const

export function PitchChecklistView(props: PitchChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
