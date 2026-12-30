import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Signal threshold / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildThresholdsProps = CompositionProps & NavigationProps

const definition = {
  name: 'BuildThresholds',
  group: 'app-build',
  title: 'Signal threshold | Assembling systems',
  preset: ['special1'],
} as const

export function BuildThresholdsView(props: BuildThresholdsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
