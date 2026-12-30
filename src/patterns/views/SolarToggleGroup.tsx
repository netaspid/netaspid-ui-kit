import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Channels / Solar power. Supply a profile with three objects and three stages. */
export type SolarToggleGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'SolarToggleGroup',
  group: 'app-solar',
  title: 'Channels | Solar power',
  preset: ['special4'],
} as const

export function SolarToggleGroupView(props: SolarToggleGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
