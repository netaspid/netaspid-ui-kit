import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition / Support. Supply a profile with three objects and three stages. */
export type SupportStageRailProps = CompositionProps & NavigationProps

const definition = {
  name: 'SupportStageRail',
  group: 'app-support',
  title: 'Transition | Support',
  preset: ['special0'],
} as const

export function SupportStageRailView(props: SupportStageRailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
