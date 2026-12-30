import { createPattern } from './patterns/Pattern'
import { MarkdownPreviewView } from './patterns/views/MarkdownPreview'

export type { MarkdownPreviewProps } from './patterns/views/MarkdownPreview'

/** Preview of markings. */
export const MarkdownPreview = createPattern(MarkdownPreviewView)
