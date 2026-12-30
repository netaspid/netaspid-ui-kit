import { createPattern } from './patterns/Pattern'
import { SavedLayoutsView } from './patterns/views/SavedLayouts'

export type { SavedLayoutsProps } from './patterns/views/SavedLayouts'

/** Layout profiles. */
export const SavedLayouts = createPattern(SavedLayoutsView)
