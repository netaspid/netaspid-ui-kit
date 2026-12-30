import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition / Production. Supply a profile with three objects and three stages. */
export type WorkshopStageRailProps = CompositionProps & NavigationProps

const definition = {
  name: 'WorkshopStageRail',
  group: 'app-workshop',
  title: 'Transition | Production',
  preset: ['special0'],
} as const

export function WorkshopStageRailView(props: WorkshopStageRailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
