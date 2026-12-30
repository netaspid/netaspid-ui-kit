import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Air quality. Supply a profile with three objects and three stages. */
export type AirValueFieldProps = CompositionProps

const definition = {
  name: 'AirValueField',
  group: 'app-air',
  title: 'Baseline deviation | Air quality',
  preset: ['unit'],
} as const

export function AirValueFieldView(props: AirValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
