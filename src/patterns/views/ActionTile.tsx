import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Action tiles. Override the default label and options through props. */
export type ActionTileProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ActionTile',
  group: 'basic',
  title: 'Action tiles',
  preset: ['tile', 'New board', ['board']],
} as const

export function ActionTileView(props: ActionTileProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
