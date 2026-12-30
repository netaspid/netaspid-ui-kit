import { createPattern } from './patterns/Pattern'
import { MessageComposerView } from './patterns/views/MessageComposer'

export type { MessageComposerProps } from './patterns/views/MessageComposer'

/** Editor of the communication. */
export const MessageComposer = createPattern(MessageComposerView)
