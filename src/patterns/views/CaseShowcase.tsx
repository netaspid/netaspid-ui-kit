import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Case cover. Override the default label and options through props. */
export type CaseShowcaseProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CaseShowcase',
  group: 'landing',
  title: 'Case cover',
  preset: ['cover', 'New delivery route', ['truck']],
} as const

export function CaseShowcaseView(props: CaseShowcaseProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
