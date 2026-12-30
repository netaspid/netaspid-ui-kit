import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Alert. */
export type AlertProps = ActionProps

const definition = {
  name: 'Alert',
  group: 'feedback',
  title: 'Alert',
}

export function AlertView(props: AlertProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
