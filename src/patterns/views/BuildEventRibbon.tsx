import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** History / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildEventRibbonProps = CompositionProps & NavigationProps

const definition = {
  name: 'BuildEventRibbon',
  group: 'app-build',
  title: 'History | Assembling systems',
  preset: ['special3'],
} as const

export function BuildEventRibbonView(props: BuildEventRibbonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
