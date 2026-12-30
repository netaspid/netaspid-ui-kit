import { createPattern } from './patterns/Pattern'
import { MediaValueFieldView } from './patterns/views/MediaValueField'

export type { MediaValueFieldProps } from './patterns/views/MediaValueField'

/** Baseline deviation / Media planning. */
export const MediaValueField = createPattern(MediaValueFieldView)
