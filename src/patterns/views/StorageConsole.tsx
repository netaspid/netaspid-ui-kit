import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderPanel } from '../renderers'

/** CDS console. */
export type StorageConsoleProps = ActionProps

const definition = {
  name: 'StorageConsole',
  group: 'templates',
  title: 'CDS console',
}

export function StorageConsoleView(props: StorageConsoleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
