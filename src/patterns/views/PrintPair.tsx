import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Printing. Supply a profile with three objects and three stages. */
export type PrintPairProps = CompositionProps

const definition = {
  name: 'PrintPair',
  group: 'app-print',
  title: 'Record comparison | Printing',
  preset: ['compare'],
} as const

export function PrintPairView(props: PrintPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
