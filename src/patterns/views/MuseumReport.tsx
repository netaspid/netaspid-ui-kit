import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumReportProps = CompositionProps & ExportProps

const definition = {
  name: 'MuseumReport',
  group: 'app-museum',
  title: 'Export report | Museum funds',
  preset: ['report'],
} as const

export function MuseumReportView(props: MuseumReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
