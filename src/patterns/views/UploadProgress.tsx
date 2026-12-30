import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Progress of shipment. Override the default label and options through props. */
export type UploadProgressProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'UploadProgress',
  group: 'feedback',
  title: 'Progress of shipment',
  preset: ['queue', 'Sending', ['Catalogue.csv', 'Accounts.pdf', 'Acts.zip']],
} as const

export function UploadProgressView(props: UploadProgressProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
