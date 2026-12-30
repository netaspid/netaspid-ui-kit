import { createPattern } from './patterns/Pattern'
import { VolumeMixerView } from './patterns/views/VolumeMixer'

export type { VolumeMixerProps } from './patterns/views/VolumeMixer'

/** Micksher. */
export const VolumeMixer = createPattern(VolumeMixerView)
