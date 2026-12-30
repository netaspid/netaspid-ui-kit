import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudThresholdProps = CompositionProps

const definition = {
  name: 'CloudThreshold',
  group: 'app-cloud',
  title: 'Threshold check | Cloud resources',
  preset: ['limit'],
} as const

export function CloudThresholdView(props: CloudThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
