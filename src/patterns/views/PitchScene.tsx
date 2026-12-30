import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Creativity testing. Supply a profile. The change handler receives the workflow state. */
export type PitchSceneProps = WorkflowProps

const definition = {
  name: 'PitchScene',
  group: 'scenarios',
  title: 'Creativity testing',
}

export function PitchSceneView(props: PitchSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
