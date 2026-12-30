import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Editorial. Supply a profile with three objects and three stages. */
export type ContentProjectionProps = CompositionProps

const definition = {
  name: 'ContentProjection',
  group: 'app-content',
  title: 'Period forecast | Editorial',
  preset: ['forecast'],
} as const

export function ContentProjectionView(props: ContentProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
