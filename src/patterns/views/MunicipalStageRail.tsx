import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalStageRailProps = CompositionProps & NavigationProps

const definition = {
  name: 'MunicipalStageRail',
  group: 'app-municipal',
  title: 'Transition | Urban services',
  preset: ['special0'],
} as const

export function MunicipalStageRailView(props: MunicipalStageRailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
