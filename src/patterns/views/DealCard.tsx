import { PatternHost } from '../Pattern'
import type { ActionProps, NavigationProps } from '../contracts'
import { renderSection } from '../renderers'

/** Deal card. */
export type DealCardProps = ActionProps & NavigationProps

const definition = {
  name: 'DealCard',
  group: 'crm',
  title: 'Deal card',
}

export function DealCardView(props: DealCardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
