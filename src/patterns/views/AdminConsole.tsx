import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Administration. */
export type AdminConsoleProps = WidgetProps

const definition = {
  name: 'AdminConsole',
  group: 'templates',
  title: 'Administration',
}

export function AdminConsoleView(props: AdminConsoleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
