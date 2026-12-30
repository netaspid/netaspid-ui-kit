import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Analysis of output. Supply a profile. The change handler receives the workflow state. */
export type SolarSceneProps = WorkflowProps

const definition = {
  name: 'SolarScene',
  group: 'scenarios',
  title: 'Analysis of output',
}

export function SolarSceneView(props: SolarSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
