import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumStatusActionProps = CompositionProps

const definition = {
  name: 'MuseumStatusAction',
  group: 'app-museum',
  title: 'Status action | Museum funds',
  preset: ['action'],
} as const

export function MuseumStatusActionView(props: MuseumStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
