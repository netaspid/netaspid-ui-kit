import { createPattern } from './patterns/Pattern'
import { LightControlView } from './patterns/views/LightControl'

export type { LightControlProps } from './patterns/views/LightControl'

/** Brightness of light. */
export const LightControl = createPattern(LightControlView)
