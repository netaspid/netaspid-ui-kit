import { PatternHost } from '../Pattern'
import type { ActionProps, NavigationProps } from '../contracts'
import { renderSection } from '../renderers'

/** Megamenu. */
export type MegaMenuProps = ActionProps & NavigationProps

const definition = {
  name: 'MegaMenu',
  group: 'web',
  title: 'Megamenu',
}

export function MegaMenuView(props: MegaMenuProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
