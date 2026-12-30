import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Entrance to the annex. Override the default label and options through props. */
export type SignInPageProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SignInPage',
  group: 'templates',
  title: 'Entrance to the annex',
  preset: ['wizard', 'Working area', ['Address', 'Code', 'Entrance']],
} as const

export function SignInPageView(props: SignInPageProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
