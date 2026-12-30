import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Section tracking. Override the default label and options through props. */
export type ScrollSpyProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ScrollSpy',
  group: 'navigation',
  title: 'Section tracking',
  preset: ['nav', 'Contents', ['Start', 'Examples', 'Outcome']],
} as const

export function ScrollSpyView(props: ScrollSpyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
