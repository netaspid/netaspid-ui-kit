import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Printing. Supply a profile with three objects and three stages. */
export type PrintValueFieldProps = CompositionProps

const definition = {
  name: 'PrintValueField',
  group: 'app-print',
  title: 'Baseline deviation | Printing',
  preset: ['unit'],
} as const

export function PrintValueFieldView(props: PrintValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
