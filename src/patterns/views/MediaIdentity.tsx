import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Media planning. Supply a profile with three objects and three stages. */
export type MediaIdentityProps = CompositionProps

const definition = {
  name: 'MediaIdentity',
  group: 'app-media',
  title: 'Item details | Media planning',
  preset: ['identity'],
} as const

export function MediaIdentityView(props: MediaIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
