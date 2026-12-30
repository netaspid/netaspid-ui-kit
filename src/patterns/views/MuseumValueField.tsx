import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumValueFieldProps = CompositionProps

const definition = {
  name: 'MuseumValueField',
  group: 'app-museum',
  title: 'Baseline deviation | Museum funds',
  preset: ['unit'],
} as const

export function MuseumValueFieldView(props: MuseumValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
