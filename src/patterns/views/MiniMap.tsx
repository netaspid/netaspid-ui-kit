import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Canvas navigator. Override the default label and options through props. */
export type MiniMapProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'MiniMap',
  group: 'advanced',
  title: 'Canvas navigator',
  preset: ['map', 'Visible region', ['List A', 'List B', 'List C']],
} as const

export function MiniMapView(props: MiniMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
