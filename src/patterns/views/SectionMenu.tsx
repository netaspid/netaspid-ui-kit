import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Section menu. Override the default label and options through props. */
export type SectionMenuProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SectionMenu',
  group: 'web',
  title: 'Section menu',
  preset: ['nav', 'Blog', ['Practice', 'Releases', 'Authors']],
} as const

export function SectionMenuView(props: SectionMenuProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
