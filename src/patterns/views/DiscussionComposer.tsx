import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Discussion of the article. Override the default label and options through props. */
export type DiscussionComposerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DiscussionComposer',
  group: 'web',
  title: 'Discussion of the article',
  preset: ['mention', 'Answer', ['Mira', 'Vera', 'Ilya']],
} as const

export function DiscussionComposerView(props: DiscussionComposerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
