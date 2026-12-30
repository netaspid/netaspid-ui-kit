import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition / Development of software. Supply a profile with three objects and three stages. */
export type DevStageRailProps = CompositionProps & NavigationProps

const definition = {
  name: 'DevStageRail',
  group: 'app-dev',
  title: 'Transition | Development of software',
  preset: ['special0'],
} as const

export function DevStageRailView(props: DevStageRailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
