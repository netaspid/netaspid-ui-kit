import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Note / Designing. Supply a profile with three objects and three stages. */
export type DesignRichTextToolbarProps = CompositionProps & NavigationProps

const definition = {
  name: 'DesignRichTextToolbar',
  group: 'app-design',
  title: 'Note | Designing',
  preset: ['special4'],
} as const

export function DesignRichTextToolbarView(props: DesignRichTextToolbarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
