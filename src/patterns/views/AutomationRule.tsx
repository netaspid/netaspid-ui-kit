import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderSection } from '../renderers'

/** Automation rule. */
export type AutomationRuleProps = WidgetProps

const definition = {
  name: 'AutomationRule',
  group: 'home',
  title: 'Automation rule',
}

export function AutomationRuleView(props: AutomationRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
