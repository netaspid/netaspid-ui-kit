import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Signal threshold / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroThresholdsProps = CompositionProps & NavigationProps

const definition = {
  name: 'AgroThresholds',
  group: 'app-agro',
  title: 'Signal threshold | Greenhouses',
  preset: ['special1'],
} as const

export function AgroThresholdsView(props: AgroThresholdsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
