import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Hexagonal density. Override the default label through props. */
export type HexbinProps = ControlProps & LabelProps

const definition = {
  name: 'Hexbin',
  group: 'charts',
  title: 'Hexagonal density',
  preset: ['hex', 'Load', []],
} as const

export function HexbinView(props: HexbinProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
