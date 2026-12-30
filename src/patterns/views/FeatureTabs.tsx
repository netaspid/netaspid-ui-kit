import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Opportunity sections. Override the default label and options through props. */
export type FeatureTabsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FeatureTabs',
  group: 'landing',
  title: 'Opportunity sections',
  preset: ['nav', 'Platform', ['Assembly', 'Launch', 'Analysis']],
} as const

export function FeatureTabsView(props: FeatureTabsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
