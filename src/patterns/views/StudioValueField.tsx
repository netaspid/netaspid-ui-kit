import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Photo studios. Supply a profile with three objects and three stages. */
export type StudioValueFieldProps = CompositionProps

const definition = {
  name: 'StudioValueField',
  group: 'app-studio',
  title: 'Baseline deviation | Photo studios',
  preset: ['unit'],
} as const

export function StudioValueFieldView(props: StudioValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
