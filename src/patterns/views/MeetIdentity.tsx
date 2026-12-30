import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Negotiating. Supply a profile with three objects and three stages. */
export type MeetIdentityProps = CompositionProps

const definition = {
  name: 'MeetIdentity',
  group: 'app-meet',
  title: 'Item details | Negotiating',
  preset: ['identity'],
} as const

export function MeetIdentityView(props: MeetIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
