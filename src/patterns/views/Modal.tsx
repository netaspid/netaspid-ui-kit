import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Modal window. */
export type ModalProps = ActionProps

const definition = {
  name: 'Modal',
  group: 'feedback',
  title: 'Modal window',
}

export function ModalView(props: ModalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
