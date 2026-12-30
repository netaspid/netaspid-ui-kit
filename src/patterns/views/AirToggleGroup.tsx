import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Channels / Air quality. Supply a profile with three objects and three stages. */
export type AirToggleGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'AirToggleGroup',
  group: 'app-air',
  title: 'Channels | Air quality',
  preset: ['special4'],
} as const

export function AirToggleGroupView(props: AirToggleGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
