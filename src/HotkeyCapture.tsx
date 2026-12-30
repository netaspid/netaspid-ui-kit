import { createPattern } from './patterns/Pattern'
import { HotkeyCaptureView } from './patterns/views/HotkeyCapture'

export type { HotkeyCaptureProps } from './patterns/views/HotkeyCapture'

/** Recording the combination. */
export const HotkeyCapture = createPattern(HotkeyCaptureView)
