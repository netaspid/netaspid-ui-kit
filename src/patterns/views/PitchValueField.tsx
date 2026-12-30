import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchValueFieldProps = CompositionProps

const definition = {
  name: 'PitchValueField',
  group: 'app-pitch',
  title: 'Baseline deviation | Advertising agency',
  preset: ['unit'],
} as const

export function PitchValueFieldView(props: PitchValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
