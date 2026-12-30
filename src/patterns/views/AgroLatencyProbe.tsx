import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Measurement / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroLatencyProbeProps = CompositionProps & NavigationProps

const definition = {
  name: 'AgroLatencyProbe',
  group: 'app-agro',
  title: 'Measurement | Greenhouses',
  preset: ['special2'],
} as const

export function AgroLatencyProbeView(props: AgroLatencyProbeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
