import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Choosing language. */
export type LanguageMenuProps = ActionProps

const definition = {
  name: 'LanguageMenu',
  group: 'web',
  title: 'Choosing language',
}

export function LanguageMenuView(props: LanguageMenuProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
