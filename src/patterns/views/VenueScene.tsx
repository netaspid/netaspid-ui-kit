import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Selection of session. Supply a profile. The change handler receives the workflow state. */
export type VenueSceneProps = WorkflowProps

const definition = {
  name: 'VenueScene',
  group: 'scenarios',
  title: 'Selection of session',
}

export function VenueSceneView(props: VenueSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
