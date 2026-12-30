import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Page address. Override the default label through props. */
export type UrlInputProps = ControlProps & LabelProps

const definition = {
  name: 'UrlInput',
  group: 'forms',
  title: 'Page address',
  preset: ['url', 'Website', []],
} as const

export function UrlInputView(props: UrlInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
