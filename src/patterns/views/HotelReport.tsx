import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Hotels. Supply a profile with three objects and three stages. */
export type HotelReportProps = CompositionProps & ExportProps

const definition = {
  name: 'HotelReport',
  group: 'app-hotel',
  title: 'Export report | Hotels',
  preset: ['report'],
} as const

export function HotelReportView(props: HotelReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
