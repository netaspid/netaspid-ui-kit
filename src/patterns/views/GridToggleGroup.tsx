import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Channels / The power grid. Supply a profile with three objects and three stages. */
export type GridToggleGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'GridToggleGroup',
  group: 'app-grid',
  title: 'Channels | The power grid',
  preset: ['special4'],
} as const

export function GridToggleGroupView(props: GridToggleGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
