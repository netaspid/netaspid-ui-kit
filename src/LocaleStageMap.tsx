import { createPattern } from './patterns/Pattern'
import { LocaleStageMapView } from './patterns/views/LocaleStageMap'

export type { LocaleStageMapProps } from './patterns/views/LocaleStageMap'

/** Transition matrix / Translations. */
export const LocaleStageMap = createPattern(LocaleStageMapView)
