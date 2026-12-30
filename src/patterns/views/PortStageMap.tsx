import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortStageMapProps = CompositionProps

const definition = {
  name: 'PortStageMap',
  group: 'app-port',
  title: 'Transition matrix | Maritime logistics',
  preset: ['matrix'],
} as const

export function PortStageMapView(props: PortStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
