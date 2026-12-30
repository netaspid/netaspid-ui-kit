import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Basement of the site. */
export type SiteFooterProps = ActionProps

const definition = {
  name: 'SiteFooter',
  group: 'web',
  title: 'Basement of the site',
}

export function SiteFooterView(props: SiteFooterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
