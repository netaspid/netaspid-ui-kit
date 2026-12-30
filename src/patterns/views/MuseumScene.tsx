import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Recording. Supply a profile. The change handler receives the workflow state. */
export type MuseumSceneProps = WorkflowProps

const definition = {
  name: 'MuseumScene',
  group: 'scenarios',
  title: 'Recording',
}

export function MuseumSceneView(props: MuseumSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
