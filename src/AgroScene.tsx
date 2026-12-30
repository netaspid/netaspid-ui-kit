import { createPattern } from './patterns/Pattern'
import { AgroSceneView } from './patterns/views/AgroScene'

export type { AgroSceneProps } from './patterns/views/AgroScene'

/** Humidity control. */
export const AgroScene = createPattern(AgroSceneView)
