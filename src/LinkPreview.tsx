import { createPattern } from './patterns/Pattern'
import { LinkPreviewView } from './patterns/views/LinkPreview'

export type { LinkPreviewProps } from './patterns/views/LinkPreview'

/** Icon reference. */
export const LinkPreview = createPattern(LinkPreviewView)
