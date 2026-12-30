import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Process Manager. */
export type ProcessListProps = ActionProps

const definition = {
  name: 'ProcessList',
  group: 'os',
  title: 'Process Manager',
}

export function ProcessListView(props: ProcessListProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
