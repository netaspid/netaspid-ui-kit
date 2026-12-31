import { createContext, useContext } from 'react'
import type { Substitutions } from './types'

export const defaults = {
  locale: 'en',
  translate: (message: string, values?: Substitutions): string =>
    message.replace(/\{(\w+)\}/g, (key, name) =>
      values && Object.hasOwn(values, name) ? String(values[name]) : key,
    ),
}

export const LocaleContext = createContext(defaults)

/** Read the active locale and translation function. */
export function useLocale() {
  return useContext(LocaleContext)
}
