import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Media planning. Supply a profile with three objects and three stages. */
export type MediaLookupProps = CompositionProps

const definition = {
  name: 'MediaLookup',
  group: 'app-media',
  title: 'Item lookup | Media planning',
  preset: ['finder'],
} as const

export function MediaLookupView(props: MediaLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
