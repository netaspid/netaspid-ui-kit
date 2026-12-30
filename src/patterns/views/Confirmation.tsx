import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Confirmation. */
export type ConfirmationProps = ActionProps

const definition = {
  name: 'Confirmation',
  group: 'feedback',
  title: 'Confirmation',
}

export function ConfirmationView(props: ConfirmationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
