import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Icon reference. Override the default label and options through props. */
export type LinkPreviewProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LinkPreview',
  group: 'basic',
  title: 'Icon reference',
  preset: ['tile', 'External resource', ['link']],
} as const

export function LinkPreviewView(props: LinkPreviewProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
