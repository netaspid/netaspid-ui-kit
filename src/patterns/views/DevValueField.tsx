import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Development of software. Supply a profile with three objects and three stages. */
export type DevValueFieldProps = CompositionProps

const definition = {
  name: 'DevValueField',
  group: 'app-dev',
  title: 'Baseline deviation | Development of software',
  preset: ['unit'],
} as const

export function DevValueFieldView(props: DevValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
