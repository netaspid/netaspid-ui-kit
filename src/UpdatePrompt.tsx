import { createPattern } from './patterns/Pattern'
import { UpdatePromptView } from './patterns/views/UpdatePrompt'

export type { UpdatePromptProps } from './patterns/views/UpdatePrompt'

/** Proposal for updating. */
export const UpdatePrompt = createPattern(UpdatePromptView)
