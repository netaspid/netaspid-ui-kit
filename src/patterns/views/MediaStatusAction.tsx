import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Media planning. Supply a profile with three objects and three stages. */
export type MediaStatusActionProps = CompositionProps

const definition = {
  name: 'MediaStatusAction',
  group: 'app-media',
  title: 'Status action | Media planning',
  preset: ['action'],
} as const

export function MediaStatusActionView(props: MediaStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
