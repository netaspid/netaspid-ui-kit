import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Printing. Supply a profile with three objects and three stages. */
export type PrintSelectionTotalProps = CompositionProps

const definition = {
  name: 'PrintSelectionTotal',
  group: 'app-print',
  title: 'Selection total | Printing',
  preset: ['sum'],
} as const

export function PrintSelectionTotalView(props: PrintSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
