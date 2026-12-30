import { createPattern } from './patterns/Pattern'
import { MacroRecorderView } from './patterns/views/MacroRecorder'

export type { MacroRecorderProps } from './patterns/views/MacroRecorder'

/** Recording of macro-team. */
export const MacroRecorder = createPattern(MacroRecorderView)
