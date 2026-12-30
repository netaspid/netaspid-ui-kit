import { createPattern } from './patterns/Pattern'
import { LockScreenView } from './patterns/views/LockScreen'

export type { LockScreenProps } from './patterns/views/LockScreen'

/** Lock screen. */
export const LockScreen = createPattern(LockScreenView)
