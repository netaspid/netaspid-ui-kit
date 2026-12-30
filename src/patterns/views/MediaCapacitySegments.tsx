import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Structure / Media planning. Supply a profile with three objects and three stages. */
export type MediaCapacitySegmentsProps = CompositionProps & NavigationProps

const definition = {
  name: 'MediaCapacitySegments',
  group: 'app-media',
  title: 'Structure | Media planning',
  preset: ['special3'],
} as const

export function MediaCapacitySegmentsView(props: MediaCapacitySegmentsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
