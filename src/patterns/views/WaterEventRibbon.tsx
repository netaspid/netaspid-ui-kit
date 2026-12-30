import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** History / Water supply. Supply a profile with three objects and three stages. */
export type WaterEventRibbonProps = CompositionProps & NavigationProps

const definition = {
  name: 'WaterEventRibbon',
  group: 'app-water',
  title: 'History | Water supply',
  preset: ['special3'],
} as const

export function WaterEventRibbonView(props: WaterEventRibbonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
