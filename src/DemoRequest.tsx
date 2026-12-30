import { createPattern } from './patterns/Pattern'
import { DemoRequestView } from './patterns/views/DemoRequest'

export type { DemoRequestProps } from './patterns/views/DemoRequest'

/** Application for consultation. */
export const DemoRequest = createPattern(DemoRequestView)
