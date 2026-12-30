import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Loading area. Override the default label through props. */
export type FileDropzoneProps = ControlProps & LabelProps

const definition = {
  name: 'FileDropzone',
  group: 'forms',
  title: 'Loading area',
  preset: ['upload', 'Add a document', []],
} as const

export function FileDropzoneView(props: FileDropzoneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
