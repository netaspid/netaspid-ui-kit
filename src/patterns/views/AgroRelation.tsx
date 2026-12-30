import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroRelationProps = CompositionProps

const definition = {
  name: 'AgroRelation',
  group: 'app-agro',
  title: 'Related item | Greenhouses',
  preset: ['relation'],
} as const

export function AgroRelationView(props: AgroRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
