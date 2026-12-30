import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Note / Insurance. Supply a profile with three objects and three stages. */
export type PolicyRichTextToolbarProps = CompositionProps & NavigationProps

const definition = {
  name: 'PolicyRichTextToolbar',
  group: 'app-policy',
  title: 'Note | Insurance',
  preset: ['special4'],
} as const

export function PolicyRichTextToolbarView(props: PolicyRichTextToolbarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
