import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Library. Supply a profile with three objects and three stages. */
export type LibraryRuleProps = CompositionProps

const definition = {
  name: 'LibraryRule',
  group: 'app-library',
  title: 'Selection rule | Library',
  preset: ['filter'],
} as const

export function LibraryRuleView(props: LibraryRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
