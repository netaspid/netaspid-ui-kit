import { createPattern } from './patterns/Pattern'
import { LocalizationPreviewView } from './patterns/views/LocalizationPreview'

export type { LocalizationPreviewProps } from './patterns/views/LocalizationPreview'

/** Language options. */
export const LocalizationPreview = createPattern(LocalizationPreviewView)
