import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudRelationProps = CompositionProps

const definition = {
  name: 'CloudRelation',
  group: 'app-cloud',
  title: 'Related item | Cloud resources',
  preset: ['relation'],
} as const

export function CloudRelationView(props: CloudRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
