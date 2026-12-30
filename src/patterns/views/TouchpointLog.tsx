import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** History of contacts. */
export type TouchpointLogProps = ActionProps

const definition = {
  name: 'TouchpointLog',
  group: 'crm',
  title: 'History of contacts',
}

export function TouchpointLogView(props: TouchpointLogProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
