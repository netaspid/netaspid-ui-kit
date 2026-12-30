import { createPattern } from './patterns/Pattern'
import { ToggleButtonView } from './patterns/views/ToggleButton'

export type { ToggleButtonProps } from './patterns/views/ToggleButton'

/** Fixed button. */
export const ToggleButton = createPattern(ToggleButtonView)
