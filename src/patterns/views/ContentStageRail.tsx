import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition / Editorial. Supply a profile with three objects and three stages. */
export type ContentStageRailProps = CompositionProps & NavigationProps

const definition = {
  name: 'ContentStageRail',
  group: 'app-content',
  title: 'Transition | Editorial',
  preset: ['special0'],
} as const

export function ContentStageRailView(props: ContentStageRailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
