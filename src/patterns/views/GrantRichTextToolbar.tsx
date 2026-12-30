import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Note / Grants. Supply a profile with three objects and three stages. */
export type GrantRichTextToolbarProps = CompositionProps & NavigationProps

const definition = {
  name: 'GrantRichTextToolbar',
  group: 'app-grant',
  title: 'Note | Grants',
  preset: ['special4'],
} as const

export function GrantRichTextToolbarView(props: GrantRichTextToolbarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
