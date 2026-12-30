import { createPattern } from './patterns/Pattern'
import { ScenePresetView } from './patterns/views/ScenePreset'

export type { ScenePresetProps } from './patterns/views/ScenePreset'

/** The scene at home. */
export const ScenePreset = createPattern(ScenePresetView)
