import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Brief communication. */
export type ToastProps = ActionProps

const definition = {
  name: 'Toast',
  group: 'feedback',
  title: 'Brief communication',
}

export function ToastView(props: ToastProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
