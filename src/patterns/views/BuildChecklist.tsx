import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildChecklistProps = CompositionProps

const definition = {
  name: 'BuildChecklist',
  group: 'app-build',
  title: 'Completeness check | Assembling systems',
  preset: ['quality'],
} as const

export function BuildChecklistView(props: BuildChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
