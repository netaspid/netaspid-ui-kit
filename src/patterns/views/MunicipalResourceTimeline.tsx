import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Deadline / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'MunicipalResourceTimeline',
  group: 'app-municipal',
  title: 'Deadline | Urban services',
  preset: ['special2'],
} as const

export function MunicipalResourceTimelineView(props: MunicipalResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
