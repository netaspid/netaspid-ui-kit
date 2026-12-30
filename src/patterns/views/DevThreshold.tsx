import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Development of software. Supply a profile with three objects and three stages. */
export type DevThresholdProps = CompositionProps

const definition = {
  name: 'DevThreshold',
  group: 'app-dev',
  title: 'Threshold check | Development of software',
  preset: ['limit'],
} as const

export function DevThresholdView(props: DevThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
