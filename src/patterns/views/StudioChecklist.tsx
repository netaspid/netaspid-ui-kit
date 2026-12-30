import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Photo studios. Supply a profile with three objects and three stages. */
export type StudioChecklistProps = CompositionProps

const definition = {
  name: 'StudioChecklist',
  group: 'app-studio',
  title: 'Completeness check | Photo studios',
  preset: ['quality'],
} as const

export function StudioChecklistView(props: StudioChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
