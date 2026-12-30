import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Relocations. Supply a profile with three objects and three stages. */
export type MoveThresholdProps = CompositionProps

const definition = {
  name: 'MoveThreshold',
  group: 'app-move',
  title: 'Threshold check | Relocations',
  preset: ['limit'],
} as const

export function MoveThresholdView(props: MoveThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
