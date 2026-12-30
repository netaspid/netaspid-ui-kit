import { createPattern } from './patterns/Pattern'
import { AudioChapterView } from './patterns/views/AudioChapter'

export type { AudioChapterProps } from './patterns/views/AudioChapter'

/** Record chapters. */
export const AudioChapter = createPattern(AudioChapterView)
