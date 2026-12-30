import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Properties of the object. */
export type PropertyGridProps = ActionProps

const definition = {
  name: 'PropertyGrid',
  group: 'patterns',
  title: 'Properties of the object',
}

export function PropertyGridView(props: PropertyGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
