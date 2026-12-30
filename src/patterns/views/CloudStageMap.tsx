import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudStageMapProps = CompositionProps

const definition = {
  name: 'CloudStageMap',
  group: 'app-cloud',
  title: 'Transition matrix | Cloud resources',
  preset: ['matrix'],
} as const

export function CloudStageMapView(props: CloudStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
