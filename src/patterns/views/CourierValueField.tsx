import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierValueFieldProps = CompositionProps

const definition = {
  name: 'CourierValueField',
  group: 'app-courier',
  title: 'Baseline deviation | Courier delivery',
  preset: ['unit'],
} as const

export function CourierValueFieldView(props: CourierValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
