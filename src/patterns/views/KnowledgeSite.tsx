import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** Website and magazine. The change handler receives the current scenario state. */
export type KnowledgeSiteProps = SceneProps<'KnowledgeSite'>

const definition = {
  name: 'KnowledgeSite',
  group: 'scenarios',
  title: 'Website and magazine',
}

export function KnowledgeSiteView(props: KnowledgeSiteProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
