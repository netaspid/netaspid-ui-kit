import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Stages of transaction. */
export type StageRailProps = ActionProps

const definition = {
  name: 'StageRail',
  group: 'crm',
  title: 'Stages of transaction',
}

export function StageRailView(props: StageRailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
