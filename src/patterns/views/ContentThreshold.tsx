import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Editorial. Supply a profile with three objects and three stages. */
export type ContentThresholdProps = CompositionProps

const definition = {
  name: 'ContentThreshold',
  group: 'app-content',
  title: 'Threshold check | Editorial',
  preset: ['limit'],
} as const

export function ContentThresholdView(props: ContentThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
