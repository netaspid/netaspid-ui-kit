import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Note / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchRichTextToolbarProps = CompositionProps & NavigationProps

const definition = {
  name: 'PitchRichTextToolbar',
  group: 'app-pitch',
  title: 'Note | Advertising agency',
  preset: ['special4'],
} as const

export function PitchRichTextToolbarView(props: PitchRichTextToolbarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
