import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Availability map. */
export type PathMatrixProps = ActionProps

const definition = {
  name: 'PathMatrix',
  group: 'patterns',
  title: 'Availability map',
}

export function PathMatrixView(props: PathMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
