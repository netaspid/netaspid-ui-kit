import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardStageRailProps = CompositionProps & NavigationProps

const definition = {
  name: 'OnboardStageRail',
  group: 'app-onboard',
  title: 'Transition | Staff adaptation',
  preset: ['special0'],
} as const

export function OnboardStageRailView(props: OnboardStageRailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
