import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Transportation. Supply a profile with three objects and three stages. */
export type CargoValueFieldProps = CompositionProps

const definition = {
  name: 'CargoValueField',
  group: 'app-cargo',
  title: 'Baseline deviation | Transportation',
  preset: ['unit'],
} as const

export function CargoValueFieldView(props: CargoValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
