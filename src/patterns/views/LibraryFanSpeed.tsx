import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regulator / Library. Supply a profile with three objects and three stages. */
export type LibraryFanSpeedProps = CompositionProps & NavigationProps

const definition = {
  name: 'LibraryFanSpeed',
  group: 'app-library',
  title: 'Regulator | Library',
  preset: ['special4'],
} as const

export function LibraryFanSpeedView(props: LibraryFanSpeedProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
