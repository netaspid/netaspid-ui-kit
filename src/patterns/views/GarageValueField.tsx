import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Autoservice. Supply a profile with three objects and three stages. */
export type GarageValueFieldProps = CompositionProps

const definition = {
  name: 'GarageValueField',
  group: 'app-garage',
  title: 'Baseline deviation | Autoservice',
  preset: ['unit'],
} as const

export function GarageValueFieldView(props: GarageValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
