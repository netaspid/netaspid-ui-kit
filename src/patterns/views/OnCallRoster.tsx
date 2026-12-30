import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Shift duty. */
export type OnCallRosterProps = ActionProps

const definition = {
  name: 'OnCallRoster',
  group: 'monitoring',
  title: 'Shift duty',
}

export function OnCallRosterView(props: OnCallRosterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
