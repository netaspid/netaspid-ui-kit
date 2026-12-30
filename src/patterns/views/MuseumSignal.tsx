import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumSignalProps = CompositionProps

const definition = {
  name: 'MuseumSignal',
  group: 'app-museum',
  title: 'Analytics dashboard | Museum funds',
  preset: ['trend'],
} as const

export function MuseumSignalView(props: MuseumSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
