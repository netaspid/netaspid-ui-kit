import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Filter groups. */
export type MultiFacetProps = ActionProps

const definition = {
  name: 'MultiFacet',
  group: 'patterns',
  title: 'Filter groups',
}

export function MultiFacetView(props: MultiFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
