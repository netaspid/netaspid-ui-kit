import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / The railway. Supply a profile with three objects and three stages. */
export type RailStatusActionProps = CompositionProps

const definition = {
  name: 'RailStatusAction',
  group: 'app-rail',
  title: 'Status action | The railway',
  preset: ['action'],
} as const

export function RailStatusActionView(props: RailStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
