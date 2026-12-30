import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Review / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumTriStateCheckboxProps = CompositionProps & NavigationProps

const definition = {
  name: 'MuseumTriStateCheckbox',
  group: 'app-museum',
  title: 'Review | Museum funds',
  preset: ['special1'],
} as const

export function MuseumTriStateCheckboxView(props: MuseumTriStateCheckboxProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
