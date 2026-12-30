import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumIdentityProps = CompositionProps

const definition = {
  name: 'MuseumIdentity',
  group: 'app-museum',
  title: 'Item details | Museum funds',
  preset: ['identity'],
} as const

export function MuseumIdentityView(props: MuseumIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
