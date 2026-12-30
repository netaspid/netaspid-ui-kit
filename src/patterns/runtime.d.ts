import type { useLocale } from '../LocaleProvider'
import type { PatternDefinition, PatternProps } from './Pattern'
export function mountPattern(
  root: ShadowRoot,
  definition: PatternDefinition,
  props: PatternProps,
  events: { current: PatternProps },
  appearance: { style: string; theme: string; density: string },
  localization: ReturnType<typeof useLocale>,
): { readState: () => Record<string, unknown>; dispose: () => void }
