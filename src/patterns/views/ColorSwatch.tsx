import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Color pattern. Override the default label through props. */
export type ColorSwatchProps = ControlProps & LabelProps

const definition = {
  name: 'ColorSwatch',
  group: 'basic',
  title: 'Color pattern',
  preset: ['colors', 'Accent', []],
} as const

export function ColorSwatchView(props: ColorSwatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
