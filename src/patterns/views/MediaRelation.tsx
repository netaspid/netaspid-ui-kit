import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Media planning. Supply a profile with three objects and three stages. */
export type MediaRelationProps = CompositionProps

const definition = {
  name: 'MediaRelation',
  group: 'app-media',
  title: 'Related item | Media planning',
  preset: ['relation'],
} as const

export function MediaRelationView(props: MediaRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
