import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Editorial. Supply a profile with three objects and three stages. */
export type ContentStatusActionProps = CompositionProps

const definition = {
  name: 'ContentStatusAction',
  group: 'app-content',
  title: 'Status action | Editorial',
  preset: ['action'],
} as const

export function ContentStatusActionView(props: ContentStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
