import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Version comparison. Override the default label and options through props. */
export type DiffViewerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DiffViewer',
  group: 'advanced',
  title: 'Version comparison',
  preset: ['diff', 'Limit', ['240', '480']],
} as const

export function DiffViewerView(props: DiffViewerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
