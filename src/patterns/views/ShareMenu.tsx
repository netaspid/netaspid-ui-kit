import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Share the material. Override the default label and options through props. */
export type ShareMenuProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ShareMenu',
  group: 'web',
  title: 'Share the material',
  preset: ['menu', 'Publication', ['Link', 'Letter', 'Code']],
} as const

export function ShareMenuView(props: ShareMenuProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
