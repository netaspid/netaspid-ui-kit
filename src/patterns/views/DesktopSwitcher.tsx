import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Virtual tables. */
export type DesktopSwitcherProps = ActionProps

const definition = {
  name: 'DesktopSwitcher',
  group: 'os',
  title: 'Virtual tables',
}

export function DesktopSwitcherView(props: DesktopSwitcherProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
