import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumOwnerProps = CompositionProps

const definition = {
  name: 'MuseumOwner',
  group: 'app-museum',
  title: 'Assignee selection | Museum funds',
  preset: ['assign'],
} as const

export function MuseumOwnerView(props: MuseumOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
