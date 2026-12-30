import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Palette of knots. Override the default label and options through props. */
export type NodePaletteProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'NodePalette',
  group: 'advanced',
  title: 'Palette of knots',
  preset: ['tiles', 'Add', ['play', 'split', 'filter', 'stop']],
} as const

export function NodePaletteView(props: NodePaletteProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
