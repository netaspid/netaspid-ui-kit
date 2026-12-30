import { createPattern } from './patterns/Pattern'
import { PowerMenuView } from './patterns/views/PowerMenu'

export type { PowerMenuProps } from './patterns/views/PowerMenu'

/** Conclusion of session. */
export const PowerMenu = createPattern(PowerMenuView)
