import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Training planning. Supply a profile. The change handler receives the workflow state. */
export type SportSceneProps = WorkflowProps

const definition = {
  name: 'SportScene',
  group: 'scenarios',
  title: 'Training planning',
}

export function SportSceneView(props: SportSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
