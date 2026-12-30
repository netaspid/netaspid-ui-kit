import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Article cover. Override the default label and options through props. */
export type ArticleCoverProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ArticleCover',
  group: 'web',
  title: 'Article cover',
  preset: ['cover', 'Light in architecture', ['light']],
} as const

export function ArticleCoverView(props: ArticleCoverProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
