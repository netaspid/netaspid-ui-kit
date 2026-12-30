import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumProjectionProps = CompositionProps

const definition = {
  name: 'MuseumProjection',
  group: 'app-museum',
  title: 'Period forecast | Museum funds',
  preset: ['forecast'],
} as const

export function MuseumProjectionView(props: MuseumProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
