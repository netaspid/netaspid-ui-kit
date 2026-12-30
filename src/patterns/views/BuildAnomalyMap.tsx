import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map of events / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildAnomalyMapProps = CompositionProps & NavigationProps

const definition = {
  name: 'BuildAnomalyMap',
  group: 'app-build',
  title: 'Map of events | Assembling systems',
  preset: ['special0'],
} as const

export function BuildAnomalyMapView(props: BuildAnomalyMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
