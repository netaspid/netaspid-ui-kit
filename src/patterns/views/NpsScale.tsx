import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Scale of recommendation. Override the default label through props. */
export type NpsScaleProps = ControlProps & LabelProps

const definition = {
  name: 'NpsScale',
  group: 'forms',
  title: 'Scale of recommendation',
  preset: ['nps', 'Readiness to recommend', []],
} as const

export function NpsScaleView(props: NpsScaleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
