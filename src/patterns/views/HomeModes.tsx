import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** House modes. Override the default label and options through props. */
export type HomeModesProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'HomeModes',
  group: 'home',
  title: 'House modes',
  preset: ['choice', 'Scene', ['Home', 'Gone', 'Sleep']],
} as const

export function HomeModesView(props: HomeModesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
