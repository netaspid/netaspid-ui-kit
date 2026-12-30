import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Partition map. Override the default label and options through props. */
export type SiteMapProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SiteMap',
  group: 'navigation',
  title: 'Partition map',
  preset: ['hierarchy', 'Portal', ['Mainstream', 'Blog', 'Authors', 'Assistance']],
} as const

export function SiteMapView(props: SiteMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
