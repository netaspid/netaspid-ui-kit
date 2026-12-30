import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Vertical panel. Override the default label and options through props. */
export type ActionRailProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ActionRail',
  group: 'basic',
  title: 'Vertical panel',
  preset: ['rail', 'Tools', ['cursor', 'type', 'shapes', 'comment']],
} as const

export function ActionRailView(props: ActionRailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
