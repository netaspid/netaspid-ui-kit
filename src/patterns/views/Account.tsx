import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Personal account. */
export type AccountProps = WidgetProps

const definition = {
  name: 'Account',
  group: 'templates',
  title: 'Personal account',
}

export function AccountView(props: AccountProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
