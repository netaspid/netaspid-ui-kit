import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Signed by hand. Override the default label through props. */
export type SignaturePadProps = ControlProps & LabelProps

const definition = {
  name: 'SignaturePad',
  group: 'forms',
  title: 'Signed by hand',
  preset: ['draw', 'Sketch', []],
} as const

export function SignaturePadView(props: SignaturePadProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
