import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Workspaces. */
export type WorkspaceSwitcherProps = ActionProps

const definition = {
  name: 'WorkspaceSwitcher',
  group: 'advanced',
  title: 'Workspaces',
}

export function WorkspaceSwitcherView(props: WorkspaceSwitcherProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
