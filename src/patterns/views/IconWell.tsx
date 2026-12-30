import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Sign container. Override the default label and options through props. */
export type IconWellProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'IconWell',
  group: 'basic',
  title: 'Sign container',
  preset: ['tiles', 'Marker', ['flag', 'star', 'pin', 'heart']],
} as const

export function IconWellView(props: IconWellProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
