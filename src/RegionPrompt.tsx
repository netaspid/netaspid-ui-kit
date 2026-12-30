import { createPattern } from './patterns/Pattern'
import { RegionPromptView } from './patterns/views/RegionPrompt'

export type { RegionPromptProps } from './patterns/views/RegionPrompt'

/** Region of site. */
export const RegionPrompt = createPattern(RegionPromptView)
