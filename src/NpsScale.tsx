import { createPattern } from './patterns/Pattern'
import { NpsScaleView } from './patterns/views/NpsScale'

export type { NpsScaleProps } from './patterns/views/NpsScale'

/** Scale of recommendation. */
export const NpsScale = createPattern(NpsScaleView)
