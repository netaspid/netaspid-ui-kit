import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Big menu. Override the default label and options through props. */
export type MegaNavigationProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'MegaNavigation',
  group: 'navigation',
  title: 'Big menu',
  preset: ['menu', 'Catalogue', ['Decisions', 'Cases', 'Prices', 'Contacts']],
} as const

export function MegaNavigationView(props: MegaNavigationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
