import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Negotiating. Supply a profile with three objects and three stages. */
export type MeetRelationProps = CompositionProps

const definition = {
  name: 'MeetRelation',
  group: 'app-meet',
  title: 'Related item | Negotiating',
  preset: ['relation'],
} as const

export function MeetRelationView(props: MeetRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
