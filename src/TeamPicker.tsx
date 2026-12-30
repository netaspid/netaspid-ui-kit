import { createPattern } from './patterns/Pattern'
import { TeamPickerView } from './patterns/views/TeamPicker'

export type { TeamPickerProps } from './patterns/views/TeamPicker'

/** Choosing teams. */
export const TeamPicker = createPattern(TeamPickerView)
