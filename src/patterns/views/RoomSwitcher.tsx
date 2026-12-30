import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Choosing a room. Override the default label and options through props. */
export type RoomSwitcherProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RoomSwitcher',
  group: 'home',
  title: 'Choosing a room',
  preset: ['gallery', 'Premises', ['kitchen', 'sofa', 'bed']],
} as const

export function RoomSwitcherView(props: RoomSwitcherProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
