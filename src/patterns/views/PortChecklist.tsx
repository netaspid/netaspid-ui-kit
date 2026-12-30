import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortChecklistProps = CompositionProps

const definition = {
  name: 'PortChecklist',
  group: 'app-port',
  title: 'Completeness check | Maritime logistics',
  preset: ['quality'],
} as const

export function PortChecklistView(props: PortChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
