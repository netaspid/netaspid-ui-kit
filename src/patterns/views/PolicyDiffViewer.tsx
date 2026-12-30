import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Difference / Insurance. Supply a profile with three objects and three stages. */
export type PolicyDiffViewerProps = CompositionProps & NavigationProps

const definition = {
  name: 'PolicyDiffViewer',
  group: 'app-policy',
  title: 'Difference | Insurance',
  preset: ['special0'],
} as const

export function PolicyDiffViewerView(props: PolicyDiffViewerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
