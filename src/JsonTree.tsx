import { createPattern } from './patterns/Pattern'
import { JsonTreeView } from './patterns/views/JsonTree'

export type { JsonTreeProps } from './patterns/views/JsonTree'

/** Inspector JSON. */
export const JsonTree = createPattern(JsonTreeView)
