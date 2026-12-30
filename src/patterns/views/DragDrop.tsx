import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Sorting by drag and drop. */
export type DragDropProps = ActionProps

const definition = {
  name: 'DragDrop',
  group: 'advanced',
  title: 'Sorting by drag and drop',
}

export function DragDropView(props: DragDropProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
