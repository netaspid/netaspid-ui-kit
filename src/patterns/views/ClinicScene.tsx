import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Admission timing. Supply a profile. The change handler receives the workflow state. */
export type ClinicSceneProps = WorkflowProps

const definition = {
  name: 'ClinicScene',
  group: 'scenarios',
  title: 'Admission timing',
}

export function ClinicSceneView(props: ClinicSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
