import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillValueFieldProps = CompositionProps

const definition = {
  name: 'FulfillValueField',
  group: 'app-fulfill',
  title: 'Baseline deviation | Warehouse and equipment',
  preset: ['unit'],
} as const

export function FulfillValueFieldView(props: FulfillValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
