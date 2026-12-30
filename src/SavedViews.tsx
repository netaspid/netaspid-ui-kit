import { createPattern } from './patterns/Pattern'
import { SavedViewsView } from './patterns/views/SavedViews'

export type { SavedViewsProps } from './patterns/views/SavedViews'

/** Named submissions. */
export const SavedViews = createPattern(SavedViewsView)
