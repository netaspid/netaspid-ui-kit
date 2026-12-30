import { PatternHost } from '../Pattern'
import type { ActionProps, NavigationProps } from '../contracts'
import { renderSection } from '../renderers'

/** Call to action. */
export type CallToActionProps = ActionProps & NavigationProps

const definition = {
  name: 'CallToAction',
  group: 'landing',
  title: 'Call to action',
}

export function CallToActionView(props: CallToActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
