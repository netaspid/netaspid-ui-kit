import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Channels / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildToggleGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'BuildToggleGroup',
  group: 'app-build',
  title: 'Channels | Assembling systems',
  preset: ['special4'],
} as const

export function BuildToggleGroupView(props: BuildToggleGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
