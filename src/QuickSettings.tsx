import { createPattern } from './patterns/Pattern'
import { QuickSettingsView } from './patterns/views/QuickSettings'

export type { QuickSettingsProps } from './patterns/views/QuickSettings'

/** Quick setups. */
export const QuickSettings = createPattern(QuickSettingsView)
