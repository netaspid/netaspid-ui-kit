import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortRelationProps = CompositionProps

const definition = {
  name: 'PortRelation',
  group: 'app-port',
  title: 'Related item | Maritime logistics',
  preset: ['relation'],
} as const

export function PortRelationView(props: PortRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
