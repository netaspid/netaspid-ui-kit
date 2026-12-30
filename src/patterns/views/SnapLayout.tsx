import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Window binding. */
export type SnapLayoutProps = ActionProps

const definition = {
  name: 'SnapLayout',
  group: 'os',
  title: 'Window binding',
}

export function SnapLayoutView(props: SnapLayoutProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
