import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Flight through stations. Supply a profile. The change handler receives the workflow state. */
export type RailSceneProps = WorkflowProps

const definition = {
  name: 'RailScene',
  group: 'scenarios',
  title: 'Flight through stations',
}

export function RailSceneView(props: RailSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
