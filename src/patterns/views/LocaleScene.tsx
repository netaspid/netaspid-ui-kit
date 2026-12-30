import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Acceptance of localization. Supply a profile. The change handler receives the workflow state. */
export type LocaleSceneProps = WorkflowProps

const definition = {
  name: 'LocaleScene',
  group: 'scenarios',
  title: 'Acceptance of localization',
}

export function LocaleSceneView(props: LocaleSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
