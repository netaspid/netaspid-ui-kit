import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Difference / Translations. Supply a profile with three objects and three stages. */
export type LocaleDiffViewerProps = CompositionProps & NavigationProps

const definition = {
  name: 'LocaleDiffViewer',
  group: 'app-locale',
  title: 'Difference | Translations',
  preset: ['special0'],
} as const

export function LocaleDiffViewerView(props: LocaleDiffViewerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
