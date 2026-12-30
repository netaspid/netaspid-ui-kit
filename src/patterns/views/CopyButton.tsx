import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Copying the value. Override the default label through props. */
export type CopyButtonProps = ControlProps & LabelProps

const definition = {
  name: 'CopyButton',
  group: 'basic',
  title: 'Copying the value',
  preset: ['copy', 'INV-30482', []],
} as const

export function CopyButtonView(props: CopyButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
