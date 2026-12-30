import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Fixed action. Override the default label and options through props. */
export type StickyCtaProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'StickyCta',
  group: 'landing',
  title: 'Fixed action',
  preset: ['tile', 'Leave the application', ['play']],
} as const

export function StickyCtaView(props: StickyCtaProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
