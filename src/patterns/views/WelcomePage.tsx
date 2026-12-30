import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Greeting. Override the default label and options through props. */
export type WelcomePageProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'WelcomePage',
  group: 'templates',
  title: 'Greeting',
  preset: ['cover', 'Start your project', ['layers']],
} as const

export function WelcomePageView(props: WelcomePageProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
