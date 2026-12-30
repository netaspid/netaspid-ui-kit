import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Choosing appearance. Override the default label and options through props. */
export type ThemeToggleProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ThemeToggle',
  group: 'web',
  title: 'Choosing appearance',
  preset: ['seg', 'Preview', ['Day', 'Evening', 'Night']],
} as const

export function ThemeToggleView(props: ThemeToggleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
