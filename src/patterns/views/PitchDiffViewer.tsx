import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Difference / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchDiffViewerProps = CompositionProps & NavigationProps

const definition = {
  name: 'PitchDiffViewer',
  group: 'app-pitch',
  title: 'Difference | Advertising agency',
  preset: ['special0'],
} as const

export function PitchDiffViewerView(props: PitchDiffViewerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
