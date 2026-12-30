import { createPattern } from './patterns/Pattern'
import { ActionSheetView } from './patterns/views/ActionSheet'

export type { ActionSheetProps } from './patterns/views/ActionSheet'

/** Action panel. */
export const ActionSheet = createPattern(ActionSheetView)
