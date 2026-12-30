import { createPattern } from './patterns/Pattern'
import { RoleDesignerView } from './patterns/views/RoleDesigner'

export type { RoleDesignerProps } from './patterns/views/RoleDesigner'

/** Designer of rights. */
export const RoleDesigner = createPattern(RoleDesignerView)
