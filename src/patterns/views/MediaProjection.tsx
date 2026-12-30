import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Media planning. Supply a profile with three objects and three stages. */
export type MediaProjectionProps = CompositionProps

const definition = {
  name: 'MediaProjection',
  group: 'app-media',
  title: 'Period forecast | Media planning',
  preset: ['forecast'],
} as const

export function MediaProjectionView(props: MediaProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
