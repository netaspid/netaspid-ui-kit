import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Next contact. */
export type NextActionProps = ActionProps

const definition = {
  name: 'NextAction',
  group: 'crm',
  title: 'Next contact',
}

export function NextActionView(props: NextActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
