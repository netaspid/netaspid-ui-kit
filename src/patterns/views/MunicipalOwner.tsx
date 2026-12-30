import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalOwnerProps = CompositionProps

const definition = {
  name: 'MunicipalOwner',
  group: 'app-municipal',
  title: 'Assignee selection | Urban services',
  preset: ['assign'],
} as const

export function MunicipalOwnerView(props: MunicipalOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
