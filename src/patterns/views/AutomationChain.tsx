import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Automation chain. Override the default label and options through props. */
export type AutomationChainProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AutomationChain',
  group: 'home',
  title: 'Automation chain',
  preset: ['path', 'Sunset', ['Event', 'Sensor', 'Light']],
} as const

export function AutomationChainView(props: AutomationChainProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
