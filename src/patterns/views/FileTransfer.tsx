import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** File transfer. Override the default label and options through props. */
export type FileTransferProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FileTransfer',
  group: 'os',
  title: 'File transfer',
  preset: ['queue', 'Buffer', ['Materials', 'Fonts', 'Resources']],
} as const

export function FileTransferView(props: FileTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
