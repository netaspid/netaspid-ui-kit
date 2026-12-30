import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Contour style. Override the default label and options through props. */
export type BorderStyleProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'BorderStyle',
  group: 'basic',
  title: 'Contour style',
  preset: ['border', 'Flooding', ['solid', 'dashed', 'dotted']],
} as const

export function BorderStyleView(props: BorderStyleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
