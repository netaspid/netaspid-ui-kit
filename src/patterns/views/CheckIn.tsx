import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Confirmation of visit. Override the default label through props. */
export type CheckInProps = ControlProps & LabelProps

const definition = {
  name: 'CheckIn',
  group: 'patterns',
  title: 'Confirmation of visit',
  preset: ['otp', 'Armour code', []],
} as const

export function CheckInView(props: CheckInProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
