import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Related facilities. */
export type RelationMapProps = ActionProps

const definition = {
  name: 'RelationMap',
  group: 'patterns',
  title: 'Related facilities',
}

export function RelationMapView(props: RelationMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
