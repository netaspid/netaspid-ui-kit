import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Personal submission. Override the default label and options through props. */
export type AudienceTabsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AudienceTabs',
  group: 'landing',
  title: 'Personal submission',
  preset: ['seg', 'For whom?', ['Teams', 'Studios', 'Business']],
} as const

export function AudienceTabsView(props: AudienceTabsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
