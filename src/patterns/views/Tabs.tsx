import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Tabs. */
export type TabsProps = ActionProps

const definition = {
  name: 'Tabs',
  group: 'navigation',
  title: 'Tabs',
}

export function TabsView(props: TabsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
