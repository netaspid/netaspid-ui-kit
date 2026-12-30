import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Sports clubs. Supply a profile with three objects and three stages. */
export type SportChecklistProps = CompositionProps

const definition = {
  name: 'SportChecklist',
  group: 'app-sport',
  title: 'Completeness check | Sports clubs',
  preset: ['quality'],
} as const

export function SportChecklistView(props: SportChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
