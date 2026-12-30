import { PatternHost } from '../Pattern'
import type { CompositionProps, ExportProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Export report / Translations. Supply a profile with three objects and three stages. */
export type LocaleReportProps = CompositionProps & ExportProps

const definition = {
  name: 'LocaleReport',
  group: 'app-locale',
  title: 'Export report | Translations',
  preset: ['report'],
} as const

export function LocaleReportView(props: LocaleReportProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
