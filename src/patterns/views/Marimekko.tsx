import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Category shares. Override the default label through props. */
export type MarimekkoProps = ControlProps & LabelProps

const definition = {
  name: 'Marimekko',
  group: 'charts',
  title: 'Category shares',
  preset: ['mekko', 'Segments', []],
} as const

export function MarimekkoView(props: MarimekkoProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
