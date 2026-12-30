import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalRelationProps = CompositionProps

const definition = {
  name: 'MunicipalRelation',
  group: 'app-municipal',
  title: 'Related item | Urban services',
  preset: ['relation'],
} as const

export function MunicipalRelationView(props: MunicipalRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
