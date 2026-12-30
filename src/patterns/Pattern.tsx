import { useLayoutEffect, useRef } from 'react'
import { useLocale } from '../LocaleProvider'
import { mountPattern } from './runtime'
import type { IconName } from '../Icon'

export interface DomainProfile {
  code: string
  name: string
  type: 'slots' | 'delivery' | 'flow' | 'review' | 'quota' | 'watch'
  ic: IconName
  names: [string, string, string]
  stages: [string, string, string]
  measure: string
  unit: string
  base: number
  verb: string
}

export interface GridRecord {
  id: string
  name: string
  stage: number
  owner: number
  amount: number
  pct: number
  date: number
  ic?: IconName
}

export interface PatternProps {
  promotion?: { code: string; percent: number }
  label?: string
  options?: readonly string[]
  profile?: DomainProfile
  series?: { read: readonly number[]; write: readonly number[] }
  rows?: readonly GridRecord[]
  initialState?: Record<string, unknown>
  onAction?: (command: string) => void
  onChange?: (state: Record<string, unknown>) => void
  onNavigate?: (target: string) => void
  onExport?: (file: { name: string; content: string; type: string }) => void
}

export interface PatternDefinition {
  name: string
  group: string
  preset?: string
  title: string
  scenario?: string
  screen?: { head: string; sub: string; icon: string; slots: string[] }
}

export function createPattern(definition: PatternDefinition) {
  function Pattern({ label, options, profile, initialState, series, rows, promotion, ...callbacks }: PatternProps) {
    const locale = useLocale()
    const localization = useRef(locale)
    const refresh = useRef<(() => void) | null>(null)
    useLayoutEffect(() => {
      if (localization.current !== locale) {
        localization.current = locale
        refresh.current?.()
      }
    }, [locale])
    const host = useRef<HTMLDivElement>(null)
    const events = useRef(callbacks)
    events.current = callbacks
    useLayoutEffect(() => {
      const element = host.current!
      const root = element.shadowRoot ?? element.attachShadow({ mode: 'open' })
      const context = element.closest<HTMLElement>('[data-style][data-theme]')
      const density = element.closest<HTMLElement>('[data-density]')
      const appearance = {
        style: context?.dataset.style ?? 'enterprise',
        theme: context?.dataset.theme ?? 'light',
        density: density?.dataset.density ?? 'regular',
      }
      const mount = (state = initialState) =>
        mountPattern(
          root,
          definition,
          { label, options, profile, initialState: state, series, rows, promotion },
          events,
          appearance,
          localization.current,
        )
      let instance = mount()
      const remount = () => {
        const state = instance.readState()
        instance.dispose()
        instance = mount(state)
      }
      refresh.current = remount
      const observer = new MutationObserver(() => {
        const next = {
          style: context?.dataset.style ?? 'enterprise',
          theme: context?.dataset.theme ?? 'light',
          density: density?.dataset.density ?? 'regular',
        }
        if (
          next.style === appearance.style &&
          next.theme === appearance.theme &&
          next.density === appearance.density
        )
          return
        Object.assign(appearance, next)
        remount()
      })
      if (context)
        observer.observe(context, {
          attributes: true,
          attributeFilter: ['data-style', 'data-theme', 'data-density'],
        })
      if (density && density !== context)
        observer.observe(density, { attributes: true, attributeFilter: ['data-density'] })
      return () => {
        refresh.current = null
        observer.disconnect()
        instance.dispose()
      }
    }, [label, options, profile, initialState, series, rows, promotion])
    return <div ref={host} lang={locale.locale} className="ns-pattern" />
  }
  Pattern.displayName = definition.name
  return Pattern
}

export type DomainPatternProps = PatternProps & { profile: DomainProfile }

export function createDomainPattern(definition: PatternDefinition) {
  const Pattern = createPattern(definition)
  return function DomainPattern(props: DomainPatternProps) {
    return <Pattern {...props} />
  }
}
