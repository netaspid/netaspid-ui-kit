import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** The scene at home. */
export type ScenePresetProps = ActionProps

const definition = {
  name: 'ScenePreset',
  group: 'home',
  title: 'The scene at home',
}

export function ScenePresetView(props: ScenePresetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
