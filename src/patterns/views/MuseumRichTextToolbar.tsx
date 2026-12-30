import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Note / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumRichTextToolbarProps = CompositionProps & NavigationProps

const definition = {
  name: 'MuseumRichTextToolbar',
  group: 'app-museum',
  title: 'Note | Museum funds',
  preset: ['special4'],
} as const

export function MuseumRichTextToolbarView(props: MuseumRichTextToolbarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
