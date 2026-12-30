import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Editorial. Supply a profile with three objects and three stages. */
export type ContentSignalProps = CompositionProps

const definition = {
  name: 'ContentSignal',
  group: 'app-content',
  title: 'Analytics dashboard | Editorial',
  preset: ['trend'],
} as const

export function ContentSignalView(props: ContentSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
