import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Sidebar. */
export type DrawerProps = ActionProps

const definition = {
  name: 'Drawer',
  group: 'feedback',
  title: 'Sidebar',
}

export function DrawerView(props: DrawerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
