import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Links / The power grid. Supply a profile with three objects and three stages. */
export type GridTopologyProps = CompositionProps & NavigationProps

const definition = {
  name: 'GridTopology',
  group: 'app-grid',
  title: 'Links | The power grid',
  preset: ['special5'],
} as const

export function GridTopologyView(props: GridTopologyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
