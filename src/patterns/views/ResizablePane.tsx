import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Variable panels. */
export type ResizablePaneProps = ActionProps

const definition = {
  name: 'ResizablePane',
  group: 'advanced',
  title: 'Variable panels',
}

export function ResizablePaneView(props: ResizablePaneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
