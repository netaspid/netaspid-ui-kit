import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsValueFieldProps = CompositionProps

const definition = {
  name: 'ReturnsValueField',
  group: 'app-returns',
  title: 'Baseline deviation | Reverse logistics',
  preset: ['unit'],
} as const

export function ReturnsValueFieldView(props: ReturnsValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
