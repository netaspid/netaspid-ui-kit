import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Desktop badge. Override the default label and options through props. */
export type DesktopIconProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DesktopIcon',
  group: 'os',
  title: 'Desktop badge',
  preset: ['tile', 'Documents', ['folder']],
} as const

export function DesktopIconView(props: DesktopIconProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
