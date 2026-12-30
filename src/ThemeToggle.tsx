import { createPattern } from './patterns/Pattern'
import { ThemeToggleView } from './patterns/views/ThemeToggle'

export type { ThemeToggleProps } from './patterns/views/ThemeToggle'

/** Choosing appearance. */
export const ThemeToggle = createPattern(ThemeToggleView)
