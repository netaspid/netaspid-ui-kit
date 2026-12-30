import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumShareProps = CompositionProps

const definition = {
  name: 'MuseumShare',
  group: 'app-museum',
  title: 'Metric breakdown | Museum funds',
  preset: ['split'],
} as const

export function MuseumShareView(props: MuseumShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
