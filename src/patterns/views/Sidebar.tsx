import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Side menu. */
export type SidebarProps = ActionProps

const definition = {
  name: 'Sidebar',
  group: 'navigation',
  title: 'Side menu',
}

export function SidebarView(props: SidebarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
