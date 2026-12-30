import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Designing. Supply a profile with three objects and three stages. */
export type DesignRelationProps = CompositionProps

const definition = {
  name: 'DesignRelation',
  group: 'app-design',
  title: 'Related item | Designing',
  preset: ['relation'],
} as const

export function DesignRelationView(props: DesignRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
