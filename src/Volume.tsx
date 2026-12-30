import { createPattern } from './patterns/Pattern'
import { VolumeView } from './patterns/views/Volume'

export type { VolumeProps } from './patterns/views/Volume'

/** Volume. */
export const Volume = createPattern(VolumeView)
