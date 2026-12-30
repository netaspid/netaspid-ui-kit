import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** History / The power grid. Supply a profile with three objects and three stages. */
export type GridEventRibbonProps = CompositionProps & NavigationProps

const definition = {
  name: 'GridEventRibbon',
  group: 'app-grid',
  title: 'History | The power grid',
  preset: ['special3'],
} as const

export function GridEventRibbonView(props: GridEventRibbonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
