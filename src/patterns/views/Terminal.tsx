import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Terminal. */
export type TerminalProps = WidgetProps

const definition = {
  name: 'Terminal',
  group: 'advanced',
  title: 'Terminal',
}

export function TerminalView(props: TerminalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
