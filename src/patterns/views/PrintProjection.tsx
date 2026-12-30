import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Printing. Supply a profile with three objects and three stages. */
export type PrintProjectionProps = CompositionProps

const definition = {
  name: 'PrintProjection',
  group: 'app-print',
  title: 'Period forecast | Printing',
  preset: ['forecast'],
} as const

export function PrintProjectionView(props: PrintProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
