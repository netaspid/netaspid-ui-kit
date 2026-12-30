import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumStageMapProps = CompositionProps

const definition = {
  name: 'MuseumStageMap',
  group: 'app-museum',
  title: 'Transition matrix | Museum funds',
  preset: ['matrix'],
} as const

export function MuseumStageMapView(props: MuseumStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
