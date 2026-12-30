import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Team loading. Pass records with unique IDs. The change handler receives selection and filter state. */
export type ResourceMatrixProps = RecordProps

const definition = {
  name: 'ResourceMatrix',
  group: 'data',
  title: 'Team loading',
}

export function ResourceMatrixView(props: ResourceMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
