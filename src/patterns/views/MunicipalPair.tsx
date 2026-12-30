import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalPairProps = CompositionProps

const definition = {
  name: 'MunicipalPair',
  group: 'app-municipal',
  title: 'Record comparison | Urban services',
  preset: ['compare'],
} as const

export function MunicipalPairView(props: MunicipalPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
