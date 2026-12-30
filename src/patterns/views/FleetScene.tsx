import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Release of transport. Supply a profile. The change handler receives the workflow state. */
export type FleetSceneProps = WorkflowProps

const definition = {
  name: 'FleetScene',
  group: 'scenarios',
  title: 'Release of transport',
}

export function FleetSceneView(props: FleetSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
