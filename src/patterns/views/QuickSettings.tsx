import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderSection } from '../renderers'

/** Quick setups. */
export type QuickSettingsProps = WidgetProps

const definition = {
  name: 'QuickSettings',
  group: 'os',
  title: 'Quick setups',
}

export function QuickSettingsView(props: QuickSettingsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
