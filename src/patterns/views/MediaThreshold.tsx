import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Media planning. Supply a profile with three objects and three stages. */
export type MediaThresholdProps = CompositionProps

const definition = {
  name: 'MediaThreshold',
  group: 'app-media',
  title: 'Threshold check | Media planning',
  preset: ['limit'],
} as const

export function MediaThresholdView(props: MediaThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
