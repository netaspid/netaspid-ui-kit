import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Closed tabs. Override the default label and options through props. */
export type ClosableTabsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ClosableTabs',
  group: 'navigation',
  title: 'Closed tabs',
  preset: ['tags', 'Editorial', ['main.ts', 'app.css', 'docs.md']],
} as const

export function ClosableTabsView(props: ClosableTabsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
