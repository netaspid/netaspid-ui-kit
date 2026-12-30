import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Editorial. Supply a profile with three objects and three stages. */
export type ContentIdentityProps = CompositionProps

const definition = {
  name: 'ContentIdentity',
  group: 'app-content',
  title: 'Item details | Editorial',
  preset: ['identity'],
} as const

export function ContentIdentityView(props: ContentIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
