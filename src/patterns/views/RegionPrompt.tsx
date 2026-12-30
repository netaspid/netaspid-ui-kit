import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Region of site. Override the default label and options through props. */
export type RegionPromptProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RegionPrompt',
  group: 'web',
  title: 'Region of site',
  preset: ['select', 'Your city', ['Lipetsk', 'Samara', 'Omsk']],
} as const

export function RegionPromptView(props: RegionPromptProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
