import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Team / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalAvatarGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'MunicipalAvatarGroup',
  group: 'app-municipal',
  title: 'Team | Urban services',
  preset: ['special4'],
} as const

export function MunicipalAvatarGroupView(props: MunicipalAvatarGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
