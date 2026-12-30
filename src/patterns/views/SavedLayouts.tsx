import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Layout profiles. Override the default label and options through props. */
export type SavedLayoutsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SavedLayouts',
  group: 'advanced',
  title: 'Layout profiles',
  preset: ['views', 'Layout', ['List', 'Tiles', 'Lines']],
} as const

export function SavedLayoutsView(props: SavedLayoutsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
