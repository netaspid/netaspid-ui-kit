import { createPattern } from './patterns/Pattern'
import { SolarGenerationView } from './patterns/views/SolarGeneration'

export type { SolarGenerationProps } from './patterns/views/SolarGeneration'

/** Panel generation. */
export const SolarGeneration = createPattern(SolarGenerationView)
