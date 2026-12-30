import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Master’s schedule. Supply a profile. The change handler receives the workflow state. */
export type SalonSceneProps = WorkflowProps

const definition = {
  name: 'SalonScene',
  group: 'scenarios',
  title: 'Master’s schedule',
}

export function SalonSceneView(props: SalonSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
