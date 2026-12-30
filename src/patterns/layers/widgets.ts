import type { Runtime } from '../runtime'
import type { Pool } from '../model'
import { icon } from './surface'

export function createWidgets(runtime: Runtime) {
  const { products, groups, msg, seg, btn, ib, txt } = runtime.surface
  function widget(n: string, large = false): string {
    const group = products[n].group
    if (products[n].recipe) return runtime.inputs.renderPreset(n, large)
    if (groups[group]?.scenario) return runtime.sections.domainWidget(n)
    if (group === 'patterns') return runtime.cards.fragment(n)
    if (group === 'charts') return runtime.charts.charts(n, large)
    if (group === 'infrastructure') return runtime.equipment.hardware(n)
    if (group === 'data') return renderRecords(n, large)
    if (group === 'advanced' || group === 'templates') return runtime.panels.complexWidget(n, large)
    return renderBasic(n)
  }
  function renderBasic(n: string): string {
    switch (n) {
      case 'AppShell':
        return `<div class="miniShell"><b>${icon('drive')} ${msg("Storage system")} 01</b>${seg('shell', [msg("Warehouse"), msg("Network")])}<small data-result>3 ${msg("pool")} | 24 ${msg("disk")}</small></div>`
      case 'Sidebar':
        return `<div class="inlineMenu">${[msg("Pools"), msg("Discs"), msg("Pictures")].map((v, i) => btn('sideitem', v, ['pool', 'disk', 'snapshot'][i], 'ghost', `aria-pressed="${!i}"`)).join('')}</div>`
      case 'TopBar':
        return `<div class="miniTop">${icon('components')}<b>${msg("Cluster")} 01</b>${ib('events', 'bell', msg("Alerts"))}</div>`
      case 'Tabs':
        return `<div class="uTabs">${seg('tabitem', [msg("Review"), msg("Metrics"), msg("Events")])}<span data-result>${msg("Available")} 12 ${msg("TB")}</span></div>`
      case 'Breadcrumbs':
        return `<div class="uRow crumbs">${btn('crumb', msg("Storage"), '', 'ghost')}${icon('chevron-right')}${btn('crumb', msg("Pools"), '', 'ghost')}${icon('chevron-right')}NH-01</div>`
      case 'ContextMenu':
        return `<div class="uLine">${msg("Volume")} 01${ib('more', 'more', msg("Open menu"))}</div>`
      case 'Pagination':
        return seg('sel', ['1', '2', '3', '4', '5'])
      case 'Stepper':
        return seg('sel', [msg("1. Pool"), msg("2. Discs"), msg("3. Outcome")])
      case 'CommandPalette':
        return btn('command', msg("Search | Ctrl K"), 'command', 'plain')
      case 'TreeNavigation':
        return `<details class="tree" open><summary>${icon('network')}${msg("Cluster")}</summary><details><summary>${icon('enclosure')}${msg("Shelf")} 01</summary><p>NVMe-01</p><p>NVMe-02</p></details></details>`
      case 'Toast':
        return btn('toast', msg("Save"), 'save')
      case 'Banner':
        return `<div class="notice">${icon('info')}${msg("Maintenance at")} 20:00 ${ib('hideBanner', 'close', msg("Close"))}</div>`
      case 'Alert':
        return `<div class="notice warn">${icon('warning')}${msg("Pool’s full")} 92 %</div>`
      case 'Modal':
        return btn('modal', msg("Create a volume"), 'plus')
      case 'Confirmation':
        return btn('confirm', msg("Turn off the rule"), 'power', 'danger')
      case 'Popover':
        return `<details class="tree"><summary>${msg("Properties of Node A")}</summary>${txt(msg("Address"), '10.0.0.11') + txt(msg("Version"), '2.1.0')}</details>`
      case 'Drawer':
        return btn('drawer', msg("Volume parameters"), 'panel', 'plain')
      case 'ErrorState':
      case 'OfflineState':
        return `<div class="uCenter">${icon(n === 'ErrorState' ? 'error' : 'offline')}<b>${n === 'ErrorState' ? msg("Could not read the data") : msg("Offline")}</b><small>${msg("Updated in")} 14:02</small>${btn('retry', msg("Retry"), 'refresh', 'plain')}</div>`
      case 'LoadingState':
        return btn('create', msg("Get the data"), 'refresh', 'plain')
    }
    throw Error(`${msg("Unknown component")} ` + n)
  }
  function renderRecords(n: string, large: boolean) {
    const state = runtime.recordModel.getGridState(n)
    if (!state.rows.length) return `<div class="empty3" role="status">${msg("No records")}</div>`
    return runtime.recordActions.renderRecords(state, n, large)
  }

  return { widget, renderBasic, renderRecords }
}
