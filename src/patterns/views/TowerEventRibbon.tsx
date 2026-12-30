import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** History / Telecom. Supply a profile with three objects and three stages. */
export type TowerEventRibbonProps = CompositionProps & NavigationProps

const definition = {
  name: 'TowerEventRibbon',
  group: 'app-tower',
  title: 'History | Telecom',
  preset: ['special3'],
} as const

export function TowerEventRibbonView(props: TowerEventRibbonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
