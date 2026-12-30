import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition / Printing. Supply a profile with three objects and three stages. */
export type PrintStageRailProps = CompositionProps & NavigationProps

const definition = {
  name: 'PrintStageRail',
  group: 'app-print',
  title: 'Transition | Printing',
  preset: ['special0'],
} as const

export function PrintStageRailView(props: PrintStageRailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
