import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Subscription for news. Override the default label through props. */
export type NewsletterFieldProps = ControlProps & LabelProps

const definition = {
  name: 'NewsletterField',
  group: 'web',
  title: 'Subscription for news',
  preset: ['email', 'Letters from the editorial board', []],
} as const

export function NewsletterFieldView(props: NewsletterFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
