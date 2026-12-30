import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Disc readings. Override the default label and options through props. */
export type SmartAttributesProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SmartAttributes',
  group: 'infrastructure',
  title: 'Disc readings',
  preset: ['tasks', 'Resource', ['Depreciation', 'Mistakes', 'Temperature']],
} as const

export function SmartAttributesView(props: SmartAttributesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
