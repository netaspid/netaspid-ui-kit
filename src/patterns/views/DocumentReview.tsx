import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** Editing and harmonization. The change handler receives the current scenario state. */
export type DocumentReviewProps = SceneProps<'DocumentReview'>

const definition = {
  name: 'DocumentReview',
  group: 'scenarios',
  title: 'Editing and harmonization',
}

export function DocumentReviewView(props: DocumentReviewProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
