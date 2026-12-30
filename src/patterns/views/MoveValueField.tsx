import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Relocations. Supply a profile with three objects and three stages. */
export type MoveValueFieldProps = CompositionProps

const definition = {
  name: 'MoveValueField',
  group: 'app-move',
  title: 'Baseline deviation | Relocations',
  preset: ['unit'],
} as const

export function MoveValueFieldView(props: MoveValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
