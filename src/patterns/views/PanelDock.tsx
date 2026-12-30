import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Panel dock. Override the default label and options through props. */
export type PanelDockProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PanelDock',
  group: 'advanced',
  title: 'Panel dock',
  preset: ['dock', 'Tools', ['layers', 'palette', 'code', 'settings']],
} as const

export function PanelDockView(props: PanelDockProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
