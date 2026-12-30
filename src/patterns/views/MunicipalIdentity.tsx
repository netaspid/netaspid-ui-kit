import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalIdentityProps = CompositionProps

const definition = {
  name: 'MunicipalIdentity',
  group: 'app-municipal',
  title: 'Item details | Urban services',
  preset: ['identity'],
} as const

export function MunicipalIdentityView(props: MunicipalIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
