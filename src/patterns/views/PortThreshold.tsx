import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortThresholdProps = CompositionProps

const definition = {
  name: 'PortThreshold',
  group: 'app-port',
  title: 'Threshold check | Maritime logistics',
  preset: ['limit'],
} as const

export function PortThresholdView(props: PortThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
