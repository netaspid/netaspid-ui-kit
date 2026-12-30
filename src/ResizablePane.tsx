import { createPattern } from './patterns/Pattern'
import { ResizablePaneView } from './patterns/views/ResizablePane'

export type { ResizablePaneProps } from './patterns/views/ResizablePane'

/** Variable panels. */
export const ResizablePane = createPattern(ResizablePaneView)
