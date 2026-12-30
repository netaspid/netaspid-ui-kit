import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Editing / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumMentionsProps = CompositionProps & NavigationProps

const definition = {
  name: 'MuseumMentions',
  group: 'app-museum',
  title: 'Editing | Museum funds',
  preset: ['special2'],
} as const

export function MuseumMentionsView(props: MuseumMentionsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
