import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumSelectionTotalProps = CompositionProps

const definition = {
  name: 'MuseumSelectionTotal',
  group: 'app-museum',
  title: 'Selection total | Museum funds',
  preset: ['sum'],
} as const

export function MuseumSelectionTotalView(props: MuseumSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
