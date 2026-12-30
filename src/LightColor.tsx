import { createPattern } from './patterns/Pattern'
import { LightColorView } from './patterns/views/LightColor'

export type { LightColorProps } from './patterns/views/LightColor'

/** The color of the lights. */
export const LightColor = createPattern(LightColorView)
