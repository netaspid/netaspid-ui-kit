import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Surface layer. Override the default label and options through props. */
export type SurfaceLayerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SurfaceLayer',
  group: 'basic',
  title: 'Surface layer',
  preset: ['layers', 'Height', ['0', '1', '2', '3']],
} as const

export function SurfaceLayerView(props: SurfaceLayerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
