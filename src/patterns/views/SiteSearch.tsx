import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderSection } from '../renderers'

/** Site search. */
export type SiteSearchProps = WidgetProps

const definition = {
  name: 'SiteSearch',
  group: 'web',
  title: 'Site search',
}

export function SiteSearchView(props: SiteSearchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
