import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** History / Solar power. Supply a profile with three objects and three stages. */
export type SolarEventRibbonProps = CompositionProps & NavigationProps

const definition = {
  name: 'SolarEventRibbon',
  group: 'app-solar',
  title: 'History | Solar power',
  preset: ['special3'],
} as const

export function SolarEventRibbonView(props: SolarEventRibbonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
