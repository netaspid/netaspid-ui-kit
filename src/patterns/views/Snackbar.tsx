import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Cancellation in notice. Override the default label through props. */
export type SnackbarProps = ControlProps & LabelProps

const definition = {
  name: 'Snackbar',
  group: 'feedback',
  title: 'Cancellation in notice',
  preset: ['undo', 'Moved to the archives', []],
} as const

export function SnackbarView(props: SnackbarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
