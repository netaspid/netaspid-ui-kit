import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Skills profile. Override the default label through props. */
export type RadarProps = ControlProps & LabelProps

const definition = {
  name: 'Radar',
  group: 'charts',
  title: 'Skills profile',
  preset: ['radar', 'Team', []],
} as const

export function RadarView(props: RadarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
