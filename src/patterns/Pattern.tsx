import { memo, useLayoutEffect, useRef, type ComponentType } from 'react'
import { useLocale } from '../LocaleProvider'
import { mountPattern, type Runtime } from './runtime'
import type { IconName } from '../Icon'

/** Configuration for a domain composition or workflow. */
export interface DomainProfile {
  /** Stable domain identifier. */
  code: string
  /** Display name of the domain. */
  name: string
  /** Process family used by the workflow. */
  type: 'slots' | 'delivery' | 'flow' | 'review' | 'quota' | 'watch'
  /** Catalog icon name. */
  ic: IconName
  /** Three object names in display order. */
  names: [string, string, string]
  /** Three process stages in order. */
  stages: [string, string, string]
  /** Label for the quantity being tracked. */
  measure: string
  /** Unit displayed beside the quantity. */
  unit: string
  /** Starting quantity for the process. */
  base: number
  /** Label for the primary action. */
  verb: string
}

/** Input record for a data view. */
export interface GridRecord {
  /** Stable unique record identifier. */
  id: string
  /** Display name. */
  name: string
  /** Zero-based stage index. */
  stage: number
  /** Zero-based owner index. */
  owner: number
  /** Numeric budget for the record. */
  amount: number
  /** Completion percentage from 0 to 100. */
  pct: number
  /** Day of the month for the deadline. */
  date: number
  /** Icon for the row. Defaults to folder. */
  ic?: IconName
}

/** Shared inputs for the pattern host. Individual views select the properties they use. */
export interface PatternProps {
  /** Discount code and percentage for the checkout or promotion form. */
  promotion?: { code: string; percent: number }
  /** Label for the control. */
  label?: string
  /** Options in display order. */
  options?: readonly string[]
  /** Domain names, stages and process settings. */
  profile?: DomainProfile
  /** Read and write measurements in chronological order. */
  series?: { read: readonly number[]; write: readonly number[] }
  /** Records in their original order, keyed by unique ID. */
  rows?: readonly GridRecord[]
  /** State overrides applied on mount. */
  initialState?: Record<string, unknown>
  /** Called with the command identifier on activation. */
  onAction?: (command: string) => void
  /** Called with a snapshot of local state after interaction. */
  onChange?: (state: Record<string, unknown>) => void
  /** Called with the local target identifier when a link is activated. */
  onNavigate?: (target: string) => void
  /** Called with the generated file name, content and MIME type. */
  onExport?: (file: { name: string; content: string; type: string }) => void
}

/** Static metadata for a view. */
export interface PatternDefinition {
  /** Public component name. */
  name: string
  /** Catalog group used to select the layout. */
  group: string
  /** Control or composition preset. */
  preset?: readonly [kind: string, label?: string, options?: readonly string[]]
  /** Default title in English. */
  title: string
  /** Scenario linked from this group. */
  scenario?: string
  /** Heading, description, icon and slots for the screen. */
  screen?: { head: string; sub: string; icon: string; slots: string[] }
}

/** Shared pattern inputs with a required domain profile. */
export type DomainPatternProps = PatternProps & { profile: DomainProfile }

/** A view receives its own runtime for the lifetime of the mounted component. */
export type RenderView = (runtime: Runtime, name: string, large: boolean) => string

/** Wrap a typed view with React's shallow prop comparison. */
export function createPattern<P extends object>(View: ComponentType<P>) {
  return memo(View)
}

/** Inputs for the React host and its renderer. */
interface HostProps<State extends object> {
  /** Component identity and preset. */
  definition: PatternDefinition
  /** Renderer for this view. */
  render: RenderView
  /** Typed data and callbacks supplied by the caller. */
  inputs: Omit<PatternProps, 'onChange'> & { onChange?: (state: State) => void }
}

/** Connect the view to the active locale, appearance and DOM lifecycle. */
export function PatternHost<State extends object>({ definition, render, inputs }: HostProps<State>) {
  const { label, options, profile, initialState, series, rows, promotion, ...callbacks } = inputs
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
  const events = useRef<PatternProps>({})
  events.current = {
    ...callbacks,
    onChange: state => callbacks.onChange?.(state as State),
  }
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
        render,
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
  }, [definition, render, label, options, profile, initialState, series, rows, promotion])
  return <div ref={host} lang={locale.locale} className="ns-pattern" />
}
