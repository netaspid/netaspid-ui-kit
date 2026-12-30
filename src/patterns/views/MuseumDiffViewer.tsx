import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Difference / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumDiffViewerProps = CompositionProps & NavigationProps

const definition = {
  name: 'MuseumDiffViewer',
  group: 'app-museum',
  title: 'Difference | Museum funds',
  preset: ['special0'],
} as const

export function MuseumDiffViewerView(props: MuseumDiffViewerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
