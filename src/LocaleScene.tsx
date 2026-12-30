import { createPattern } from './patterns/Pattern'
import { LocaleSceneView } from './patterns/views/LocaleScene'

export type { LocaleSceneProps } from './patterns/views/LocaleScene'

/** Acceptance of localization. */
export const LocaleScene = createPattern(LocaleSceneView)
