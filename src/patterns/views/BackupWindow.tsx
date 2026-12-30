import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Copy window. Override the default label through props. */
export type BackupWindowProps = ControlProps & LabelProps

const definition = {
  name: 'BackupWindow',
  group: 'infrastructure',
  title: 'Copy window',
  preset: ['calendar', 'December 2026', []],
} as const

export function BackupWindowView(props: BackupWindowProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
