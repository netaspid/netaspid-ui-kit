import { createPattern } from './patterns/Pattern'
import { MuseumThresholdView } from './patterns/views/MuseumThreshold'

export type { MuseumThresholdProps } from './patterns/views/MuseumThreshold'

/** Threshold check / Museum funds. */
export const MuseumThreshold = createPattern(MuseumThresholdView)
