import { createPattern } from './patterns/Pattern'
import { UnsavedChangesView } from './patterns/views/UnsavedChanges'

export type { UnsavedChangesProps } from './patterns/views/UnsavedChanges'

/** Unsaved changes. */
export const UnsavedChanges = createPattern(UnsavedChangesView)
