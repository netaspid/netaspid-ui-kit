import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Presence. Override the default label and options through props. */
export type PresenceDotProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PresenceDot',
  group: 'basic',
  title: 'Presence',
  preset: ['presence', 'Anna Belova', ['Contact me', 'Busy', 'Moved']],
} as const

export function PresenceDotView(props: PresenceDotProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
