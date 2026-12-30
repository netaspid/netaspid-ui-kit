import { createPattern } from './patterns/Pattern'
import { PopoverView } from './patterns/views/Popover'

export type { PopoverProps } from './patterns/views/Popover'

/** Pop-up. */
export const Popover = createPattern(PopoverView)
