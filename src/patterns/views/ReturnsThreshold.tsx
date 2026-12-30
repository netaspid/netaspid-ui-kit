import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsThresholdProps = CompositionProps

const definition = {
  name: 'ReturnsThreshold',
  group: 'app-returns',
  title: 'Threshold check | Reverse logistics',
  preset: ['limit'],
} as const

export function ReturnsThresholdView(props: ReturnsThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
