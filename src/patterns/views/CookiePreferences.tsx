import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderSection } from '../renderers'

/** File settings cookie. */
export type CookiePreferencesProps = WidgetProps

const definition = {
  name: 'CookiePreferences',
  group: 'web',
  title: 'File settings cookie',
}

export function CookiePreferencesView(props: CookiePreferencesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
