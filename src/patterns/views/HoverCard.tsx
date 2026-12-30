import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Pointing card. Override the default label and options through props. */
export type HoverCardProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'HoverCard',
  group: 'feedback',
  title: 'Pointing card',
  preset: ['person', 'Profile', ['Lev Orlov', 'Anna Belova']],
} as const

export function HoverCardView(props: HoverCardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
