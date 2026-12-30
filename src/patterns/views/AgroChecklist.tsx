import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroChecklistProps = CompositionProps

const definition = {
  name: 'AgroChecklist',
  group: 'app-agro',
  title: 'Completeness check | Greenhouses',
  preset: ['quality'],
} as const

export function AgroChecklistView(props: AgroChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
