import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderPanel } from '../renderers'

/** History of change. */
export type UndoRedoProps = ActionProps

const definition = {
  name: 'UndoRedo',
  group: 'advanced',
  title: 'History of change',
}

export function UndoRedoView(props: UndoRedoProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
