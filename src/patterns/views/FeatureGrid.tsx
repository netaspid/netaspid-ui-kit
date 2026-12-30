import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Benefits grid. */
export type FeatureGridProps = ActionProps

const definition = {
  name: 'FeatureGrid',
  group: 'landing',
  title: 'Benefits grid',
}

export function FeatureGridView(props: FeatureGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
