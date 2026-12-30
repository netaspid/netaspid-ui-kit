import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition / Real estate. Supply a profile with three objects and three stages. */
export type EstateStageRailProps = CompositionProps & NavigationProps

const definition = {
  name: 'EstateStageRail',
  group: 'app-estate',
  title: 'Transition | Real estate',
  preset: ['special0'],
} as const

export function EstateStageRailView(props: EstateStageRailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
