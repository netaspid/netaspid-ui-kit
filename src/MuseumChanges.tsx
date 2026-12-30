import { createPattern } from './patterns/Pattern'
import { MuseumChangesView } from './patterns/views/MuseumChanges'

export type { MuseumChangesProps } from './patterns/views/MuseumChanges'

/** Change preview / Museum funds. */
export const MuseumChanges = createPattern(MuseumChangesView)
