import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumRelationProps = CompositionProps

const definition = {
  name: 'MuseumRelation',
  group: 'app-museum',
  title: 'Related item | Museum funds',
  preset: ['relation'],
} as const

export function MuseumRelationView(props: MuseumRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
