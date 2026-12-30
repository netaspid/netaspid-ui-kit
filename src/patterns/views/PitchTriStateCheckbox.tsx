import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Review / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchTriStateCheckboxProps = CompositionProps & NavigationProps

const definition = {
  name: 'PitchTriStateCheckbox',
  group: 'app-pitch',
  title: 'Review | Advertising agency',
  preset: ['special1'],
} as const

export function PitchTriStateCheckboxView(props: PitchTriStateCheckboxProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
