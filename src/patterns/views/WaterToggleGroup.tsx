import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Channels / Water supply. Supply a profile with three objects and three stages. */
export type WaterToggleGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'WaterToggleGroup',
  group: 'app-water',
  title: 'Channels | Water supply',
  preset: ['special4'],
} as const

export function WaterToggleGroupView(props: WaterToggleGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
