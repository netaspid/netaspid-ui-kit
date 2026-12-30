import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Modular showcase. */
export type BentoFeatureProps = ActionProps

const definition = {
  name: 'BentoFeature',
  group: 'landing',
  title: 'Modular showcase',
}

export function BentoFeatureView(props: BentoFeatureProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
