import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Share / Library. Supply a profile with three objects and three stages. */
export type LibraryPercentInputProps = CompositionProps & NavigationProps

const definition = {
  name: 'LibraryPercentInput',
  group: 'app-library',
  title: 'Share | Library',
  preset: ['special1'],
} as const

export function LibraryPercentInputView(props: LibraryPercentInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
