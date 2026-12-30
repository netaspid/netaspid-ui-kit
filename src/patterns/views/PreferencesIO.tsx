import { PatternHost } from '../Pattern'
import type { WidgetProps, ExportProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Profile settings. */
export type PreferencesIOProps = WidgetProps & ExportProps

const definition = {
  name: 'PreferencesIO',
  group: 'advanced',
  title: 'Profile settings',
}

export function PreferencesIOView(props: PreferencesIOProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
