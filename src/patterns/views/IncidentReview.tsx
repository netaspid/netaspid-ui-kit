import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** Discussion of the incident. The change handler receives the current scenario state. */
export type IncidentReviewProps = SceneProps<'IncidentReview'>

const definition = {
  name: 'IncidentReview',
  group: 'scenarios',
  title: 'Discussion of the incident',
}

export function IncidentReviewView(props: IncidentReviewProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
