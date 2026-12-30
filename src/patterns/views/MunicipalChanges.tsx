import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalChangesProps = CompositionProps

const definition = {
  name: 'MunicipalChanges',
  group: 'app-municipal',
  title: 'Change preview | Urban services',
  preset: ['audit'],
} as const

export function MunicipalChangesView(props: MunicipalChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
