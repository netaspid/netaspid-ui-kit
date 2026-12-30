import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Real estate. Supply a profile with three objects and three stages. */
export type EstateValueFieldProps = CompositionProps

const definition = {
  name: 'EstateValueField',
  group: 'app-estate',
  title: 'Baseline deviation | Real estate',
  preset: ['unit'],
} as const

export function EstateValueFieldView(props: EstateValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
