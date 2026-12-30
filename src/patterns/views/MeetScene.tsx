import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Armour for negotiation. Supply a profile. The change handler receives the workflow state. */
export type MeetSceneProps = WorkflowProps

const definition = {
  name: 'MeetScene',
  group: 'scenarios',
  title: 'Armour for negotiation',
}

export function MeetSceneView(props: MeetSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
