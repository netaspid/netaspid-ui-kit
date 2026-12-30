import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** Monitoring centre. The change handler receives the current scenario state. */
export type AlertConsoleProps = SceneProps<'AlertConsole'>

const definition = {
  name: 'AlertConsole',
  group: 'scenarios',
  title: 'Monitoring centre',
}

export function AlertConsoleView(props: AlertConsoleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
