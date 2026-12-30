import { createPattern } from './patterns/Pattern'
import { RecruitSceneView } from './patterns/views/RecruitScene'

export type { RecruitSceneProps } from './patterns/views/RecruitScene'

/** Selection funnel. */
export const RecruitScene = createPattern(RecruitSceneView)
