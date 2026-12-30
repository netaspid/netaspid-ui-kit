import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Grid binding. Override the default label and options through props. */
export type SnapGridProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SnapGrid',
  group: 'advanced',
  title: 'Grid binding',
  preset: ['matrix', 'Cell', ['snap-layout']],
} as const

export function SnapGridView(props: SnapGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
