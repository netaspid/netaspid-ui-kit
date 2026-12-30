import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Frame mask. Override the default label and options through props. */
export type AspectCropProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AspectCrop',
  group: 'basic',
  title: 'Frame mask',
  preset: ['aspect', 'Footage', ['4∶5', '1∶1', '16∶9']],
} as const

export function AspectCropView(props: AspectCropProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
