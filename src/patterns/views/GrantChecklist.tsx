import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Grants. Supply a profile with three objects and three stages. */
export type GrantChecklistProps = CompositionProps

const definition = {
  name: 'GrantChecklist',
  group: 'app-grant',
  title: 'Completeness check | Grants',
  preset: ['quality'],
} as const

export function GrantChecklistView(props: GrantChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
