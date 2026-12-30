import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Notification pause. */
export type SilenceRuleProps = ActionProps

const definition = {
  name: 'SilenceRule',
  group: 'monitoring',
  title: 'Notification pause',
}

export function SilenceRuleView(props: SilenceRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
