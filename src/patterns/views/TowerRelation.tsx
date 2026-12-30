import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Telecom. Supply a profile with three objects and three stages. */
export type TowerRelationProps = CompositionProps

const definition = {
  name: 'TowerRelation',
  group: 'app-tower',
  title: 'Related item | Telecom',
  preset: ['relation'],
} as const

export function TowerRelationView(props: TowerRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
