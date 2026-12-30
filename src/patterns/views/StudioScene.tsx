import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Rental of a film room. Supply a profile. The change handler receives the workflow state. */
export type StudioSceneProps = WorkflowProps

const definition = {
  name: 'StudioScene',
  group: 'scenarios',
  title: 'Rental of a film room',
}

export function StudioSceneView(props: StudioSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
