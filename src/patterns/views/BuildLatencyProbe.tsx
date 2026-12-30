import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Measurement / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildLatencyProbeProps = CompositionProps & NavigationProps

const definition = {
  name: 'BuildLatencyProbe',
  group: 'app-build',
  title: 'Measurement | Assembling systems',
  preset: ['special2'],
} as const

export function BuildLatencyProbeView(props: BuildLatencyProbeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
