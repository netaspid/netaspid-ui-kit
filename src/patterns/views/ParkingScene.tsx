import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Parking load. Supply a profile. The change handler receives the workflow state. */
export type ParkingSceneProps = WorkflowProps

const definition = {
  name: 'ParkingScene',
  group: 'scenarios',
  title: 'Parking load',
}

export function ParkingSceneView(props: ParkingSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
