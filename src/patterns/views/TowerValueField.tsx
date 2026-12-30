import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Telecom. Supply a profile with three objects and three stages. */
export type TowerValueFieldProps = CompositionProps

const definition = {
  name: 'TowerValueField',
  group: 'app-tower',
  title: 'Baseline deviation | Telecom',
  preset: ['unit'],
} as const

export function TowerValueFieldView(props: TowerValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
