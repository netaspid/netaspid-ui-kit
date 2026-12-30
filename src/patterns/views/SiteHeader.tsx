import { PatternHost } from '../Pattern'
import type { ActionProps, NavigationProps } from '../contracts'
import { renderSection } from '../renderers'

/** Site cap. */
export type SiteHeaderProps = ActionProps & NavigationProps

const definition = {
  name: 'SiteHeader',
  group: 'web',
  title: 'Site cap',
}

export function SiteHeaderView(props: SiteHeaderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
