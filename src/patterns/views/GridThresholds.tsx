import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Signal threshold / The power grid. Supply a profile with three objects and three stages. */
export type GridThresholdsProps = CompositionProps & NavigationProps

const definition = {
  name: 'GridThresholds',
  group: 'app-grid',
  title: 'Signal threshold | The power grid',
  preset: ['special1'],
} as const

export function GridThresholdsView(props: GridThresholdsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
