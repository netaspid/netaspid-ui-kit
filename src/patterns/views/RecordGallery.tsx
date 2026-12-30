import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Project gallery. Pass records with unique IDs. The change handler receives selection and filter state. */
export type RecordGalleryProps = RecordProps

const definition = {
  name: 'RecordGallery',
  group: 'data',
  title: 'Project gallery',
}

export function RecordGalleryView(props: RecordGalleryProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
