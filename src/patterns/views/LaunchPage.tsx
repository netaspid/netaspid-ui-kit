import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** Product landing. The change handler receives the current scenario state. */
export type LaunchPageProps = SceneProps<'LaunchPage'>

const definition = {
  name: 'LaunchPage',
  group: 'scenarios',
  title: 'Product landing',
}

export function LaunchPageView(props: LaunchPageProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
