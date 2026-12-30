import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Printing. Supply a profile with three objects and three stages. */
export type PrintShareProps = CompositionProps

const definition = {
  name: 'PrintShare',
  group: 'app-print',
  title: 'Metric breakdown | Printing',
  preset: ['split'],
} as const

export function PrintShareView(props: PrintShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
