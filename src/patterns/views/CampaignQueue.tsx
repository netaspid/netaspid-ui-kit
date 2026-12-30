import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Newsletters. Override the default label and options through props. */
export type CampaignQueueProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CampaignQueue',
  group: 'crm',
  title: 'Newsletters',
  preset: ['queue', 'Campaigns', ['Launch', 'Seminar', 'Promo']],
} as const

export function CampaignQueueView(props: CampaignQueueProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
