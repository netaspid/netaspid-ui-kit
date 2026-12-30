import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalLookupProps = CompositionProps

const definition = {
  name: 'MunicipalLookup',
  group: 'app-municipal',
  title: 'Item lookup | Urban services',
  preset: ['finder'],
} as const

export function MunicipalLookupView(props: MunicipalLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
