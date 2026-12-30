import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Sports clubs. Supply a profile with three objects and three stages. */
export type SportValueFieldProps = CompositionProps

const definition = {
  name: 'SportValueField',
  group: 'app-sport',
  title: 'Baseline deviation | Sports clubs',
  preset: ['unit'],
} as const

export function SportValueFieldView(props: SportValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
