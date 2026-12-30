import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Hotels. Supply a profile with three objects and three stages. */
export type HotelRelationProps = CompositionProps

const definition = {
  name: 'HotelRelation',
  group: 'app-hotel',
  title: 'Related item | Hotels',
  preset: ['relation'],
} as const

export function HotelRelationView(props: HotelRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
