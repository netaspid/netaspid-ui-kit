import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Master of settings. */
export type WizardProps = WidgetProps

const definition = {
  name: 'Wizard',
  group: 'advanced',
  title: 'Master of settings',
}

export function WizardView(props: WizardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
