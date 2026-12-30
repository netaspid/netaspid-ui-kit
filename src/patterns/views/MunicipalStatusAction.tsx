import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalStatusActionProps = CompositionProps

const definition = {
  name: 'MunicipalStatusAction',
  group: 'app-municipal',
  title: 'Status action | Urban services',
  preset: ['action'],
} as const

export function MunicipalStatusActionView(props: MunicipalStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
