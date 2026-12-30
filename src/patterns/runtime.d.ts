import type { PatternDefinition, PatternProps } from './Pattern'
export function mountPattern(
  root: ShadowRoot,
  definition: PatternDefinition,
  props: PatternProps,
  events: { current: PatternProps },
  appearance: { style: string; theme: string; density: string },
): { readState: () => Record<string, unknown>; dispose: () => void }
