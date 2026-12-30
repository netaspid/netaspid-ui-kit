import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Distribution of licences. Supply a profile. The change handler receives the workflow state. */
export type LicenseSceneProps = WorkflowProps

const definition = {
  name: 'LicenseScene',
  group: 'scenarios',
  title: 'Distribution of licences',
}

export function LicenseSceneView(props: LicenseSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
