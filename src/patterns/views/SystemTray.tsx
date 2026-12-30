import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** System tray. */
export type SystemTrayProps = ActionProps

const definition = {
  name: 'SystemTray',
  group: 'os',
  title: 'System tray',
}

export function SystemTrayView(props: SystemTrayProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
