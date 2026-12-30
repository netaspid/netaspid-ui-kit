import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Channels / Telecom. Supply a profile with three objects and three stages. */
export type TowerToggleGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'TowerToggleGroup',
  group: 'app-tower',
  title: 'Channels | Telecom',
  preset: ['special4'],
} as const

export function TowerToggleGroupView(props: TowerToggleGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
