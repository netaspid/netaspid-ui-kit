import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroBatchProps = CompositionProps

const definition = {
  name: 'AgroBatch',
  group: 'app-agro',
  title: 'Batch operation | Greenhouses',
  preset: ['bulk'],
} as const

export function AgroBatchView(props: AgroBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
