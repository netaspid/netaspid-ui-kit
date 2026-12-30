import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Preview of edits. */
export type ChangeSetProps = ActionProps

const definition = {
  name: 'ChangeSet',
  group: 'patterns',
  title: 'Preview of edits',
}

export function ChangeSetView(props: ChangeSetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
