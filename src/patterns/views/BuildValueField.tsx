import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildValueFieldProps = CompositionProps

const definition = {
  name: 'BuildValueField',
  group: 'app-build',
  title: 'Baseline deviation | Assembling systems',
  preset: ['unit'],
} as const

export function BuildValueFieldView(props: BuildValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
