import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalSelectionTotalProps = CompositionProps

const definition = {
  name: 'MunicipalSelectionTotal',
  group: 'app-municipal',
  title: 'Selection total | Urban services',
  preset: ['sum'],
} as const

export function MunicipalSelectionTotalView(props: MunicipalSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
