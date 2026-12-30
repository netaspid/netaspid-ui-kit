import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Media planning. Supply a profile with three objects and three stages. */
export type MediaShareProps = CompositionProps

const definition = {
  name: 'MediaShare',
  group: 'app-media',
  title: 'Metric breakdown | Media planning',
  preset: ['split'],
} as const

export function MediaShareView(props: MediaShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
