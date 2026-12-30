import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Rings of hierarchy. Override the default label through props. */
export type SunburstProps = ControlProps & LabelProps

const definition = {
  name: 'Sunburst',
  group: 'charts',
  title: 'Rings of hierarchy',
  preset: ['sun', 'Sources', []],
} as const

export function SunburstView(props: SunburstProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
