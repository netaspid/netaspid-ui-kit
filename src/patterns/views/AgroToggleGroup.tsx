import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Channels / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroToggleGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'AgroToggleGroup',
  group: 'app-agro',
  title: 'Channels | Greenhouses',
  preset: ['special4'],
} as const

export function AgroToggleGroupView(props: AgroToggleGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
