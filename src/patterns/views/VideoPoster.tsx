import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Player screensaver. Override the default label and options through props. */
export type VideoPosterProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'VideoPoster',
  group: 'web',
  title: 'Player screensaver',
  preset: ['aspect', 'Player', ['16∶9', '4∶3', '9∶16']],
} as const

export function VideoPosterView(props: VideoPosterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
