import { createPattern } from './patterns/Pattern'
import { DropdownButtonView } from './patterns/views/DropdownButton'

export type { DropdownButtonProps } from './patterns/views/DropdownButton'

/** Menu button. */
export const DropdownButton = createPattern(DropdownButtonView)
