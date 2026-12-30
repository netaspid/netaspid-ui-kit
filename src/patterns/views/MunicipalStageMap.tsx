import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalStageMapProps = CompositionProps

const definition = {
  name: 'MunicipalStageMap',
  group: 'app-municipal',
  title: 'Transition matrix | Urban services',
  preset: ['matrix'],
} as const

export function MunicipalStageMapView(props: MunicipalStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
