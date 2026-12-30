import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Taskbar. */
export type TaskbarProps = ActionProps

const definition = {
  name: 'Taskbar',
  group: 'os',
  title: 'Taskbar',
}

export function TaskbarView(props: TaskbarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
