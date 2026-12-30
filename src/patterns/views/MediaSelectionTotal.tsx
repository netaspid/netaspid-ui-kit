import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Media planning. Supply a profile with three objects and three stages. */
export type MediaSelectionTotalProps = CompositionProps

const definition = {
  name: 'MediaSelectionTotal',
  group: 'app-media',
  title: 'Selection total | Media planning',
  preset: ['sum'],
} as const

export function MediaSelectionTotalView(props: MediaSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
