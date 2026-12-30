import { createPattern } from './patterns/Pattern'
import { ScreenBrightnessView } from './patterns/views/ScreenBrightness'

export type { ScreenBrightnessProps } from './patterns/views/ScreenBrightness'

/** Screen brightness. */
export const ScreenBrightness = createPattern(ScreenBrightnessView)
