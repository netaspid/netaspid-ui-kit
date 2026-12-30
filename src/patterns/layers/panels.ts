import type { Runtime } from '../runtime'
import type { Panel } from '../model'
import { esc, icon, themes } from './surface'

export function createPanels(runtime: Runtime) {
  const { drawAll, range, txt, msg, scope, density, ib, bar, colors, c, fixedRead, pickOpt, seg, btn, t, brand, T, chip, toggle, linkTo, base } = runtime.surface
  function virtualRows(el: HTMLElement) {
    const top = Math.max(0, Math.min(9988, Math.floor(el.scrollTop / 30) - 3)),
      rows = el.querySelector<HTMLElement>('.virtualRows')
    rows!.style.transform = 'translateY(' + top * 30 + 'px)'
    rows!.innerHTML = drawAll(range(12), (i) =>
      txt('vol-' + String(top + i + 1).padStart(5, '0'), ((top + i) % 32) + 1 + ` ${msg("TB")}`),
    )
    el.closest<HTMLElement>('.scene')!.querySelector<HTMLElement>('[data-result]')!.textContent =
      `${msg("Line")} ` + (Math.floor(el.scrollTop / 30) + 1)
  }
  function initializeControls() {
    scope.dataset.density = density
    runtime.inputActions.enhanceSelects()
    scope.querySelectorAll<HTMLElement>('.virtual:not([data-init])').forEach((el) => {
      el.dataset.init = 'true'
      virtualRows(el)
      el.onscroll = () => virtualRows(el)
    })
  }
  function panels(id: string) {
    const small = id === 'DragDrop'
    return `<div class="tileOrganizer ${small ? 'listOrg' : ''}">${drawAll(small ? [msg("Metrics"), msg("Events"), msg("Journal")] : ['IOPS', msg("Capacity"), msg("Delay"), 'CPU'], (name, i) => `<div draggable="true" class="movable"><div class="uLine"><span>${icon('grip')}${name}</span><div class="uRow">${!small ? ib('width', 'expand', msg("Change the width")) : ''}${ib('movefirst', 'swap', msg("Move it higher"))}</div></div>${small ? '' : `<strong>${['98 421', msg("66 TB"), msg("0,42 ms"), '72 %'][i]}</strong>${bar([84, 68, 31, 72][i], colors[i])}`}</div>`)}</div>`
  }
  function editSample(type = msg("Line"), col = c.accent) {
    return type === msg("Line")
      ? runtime.charts.trendSVG('Editor', { series: 'a', accent: col, short: true })
      : runtime.graphics.svgGraph(
          drawAll(fixedRead.slice(0, 16), (v, i) => runtime.graphics.rect(2 + i * 20, 72 - v * 0.7, 15, v * 0.7, col)),
          msg("Panel"),
          74,
        )
  }
  function dualPlot(n: string) {
    return `<div class="chartBox"><div class="uLine">${msg("Reading")} | ${msg("k")}. IOPS <button data-act="unzoom" class="uLink" hidden>${msg("Reset")}</button></div>${runtime.charts.plot(n, runtime.charts.trendOpts(n, 'a', true))}<div class="fine">${msg("Recording")} | ${msg("k")}. IOPS</div>${runtime.charts.plot(n, runtime.charts.trendOpts(n, 'b', true))}</div>`
  }
  function complexWidget(n: string, large: boolean): string {
    switch (n) {
      case 'DashboardGrid':
      case 'DragDrop':
        return panels(n)
      case 'PanelEditor':
        return `<div class="uRow panelOpts"><input aria-label="${msg("Heading")}" data-ctrl="panel" value="${msg("Load")}">${pickOpt('panel', [msg("Line"), msg("Columns")], msg("Line"), msg("Type of graph"))}<input type="color" aria-label="${msg("Color of graphics")}" data-ctrl="panel" value="${c.accent}"></div><b data-panelname>${msg("Load")}</b><div data-result>${editSample()}</div>`
      case 'TimeRange':
        return seg('period', [msg("15 min"), msg("1 hour"), msg("6 hours")], 1) + runtime.charts.lineWidget(n, false)
      case 'SharedCursor':
        return dualPlot(n)
      case 'WorkspaceSwitcher':
        return (
          seg('role', [msg("Engineer"), msg("Operator")]) +
          `<div data-result>${txt(msg("Active pathways"), '8 / 8') + txt(msg("Discs"), '24')}</div>`
        )
      case 'ResizablePane':
        return `<div class="splitUI"><span>${msg("List")}</span><button aria-label="${msg("Separator")}" role="separator" aria-orientation="vertical" aria-valuenow="45" aria-valuemin="20" aria-valuemax="80" data-resize>${icon('grip')}</button><span>${msg("Details")}</span></div>`
      case 'UndoRedo':
        return `<div class="uLine" data-count="1" data-total="1">${ib('historyBack', 'undo', msg("Cancel"), 'disabled')}<b data-result>${msg("Panels")} | 1</b>${ib('historyForward', 'redo', msg("Retry"), 'disabled')}</div>${btn('historyAdd', msg("Add a panel"), 'plus', 'plain')}`
      case 'ShortcutEditor':
        return `<label class="formLbl">${msg("Combination to search")}<input data-shortcut value="Ctrl + K" readonly></label><small>${msg("Set the focus and press the keys")}</small>`
      case 'ThemeEditor':
        return `<div class="uLine">${msg("Accent")}<input type="color" value="${c.accent}" data-ctrl="sample" aria-label="${msg("Accent")}"></div><label class="uLine">${msg("Radius")}<input data-ctrl="sample" type="range" min="0" max="24" value="${t.radius.md}"></label><div class="colorSample" style="background:var(--hi);color:var(--hiOn)" data-result>${msg("Sample")}</div>`
      case 'PreferencesIO':
        return `<div class="uLine">${brand.name} | ${msg(themes[T])}</div><div class="uRow">${btn('prefSave', msg("Download"), 'download', 'plain')}<label class="uBtn plain inputFile">${icon('upload')}${msg("Import")}<input type="file" accept=".json" data-ctrl="prefs"></label></div>`
      case 'Terminal':
        return `<div class="cmdBox"><div data-result>help / status / clear</div><label>› <input spellcheck="false" aria-label="${msg("Local team")}" data-terminal autocomplete="off"></label></div>`
      case 'Wizard':
        return `<div class="walk" data-step="0">${stepUI(0)}</div>`
      case 'StorageConsole':
        return txt('NVMe-01', msg("66 from 96 TB")) + bar(68.75) + runtime.equipment.enclosure()
      case 'MonitoringWall':
        return txt(msg("Cluster 01"), chip(msg("Connected"))) + dualPlot(n)
      case 'AnalyticsDashboard':
        return txt(msg("Peak load"), msg("100 k. IOPS")) + runtime.charts.lineWidget(n, false)
      case 'AdminConsole':
        return [msg("Administrator"), msg("Engineer"), msg("Operator")].map((l, i) => toggle(l, i !== 2)).join('')
      case 'ProductSite':
        return `<div class="productCard"><div><b>${msg("Warehouse")}<br>${msg("business")}</b><a href="${linkTo('item-StorageConsole')}" class="uBtn">${msg("Open the console")}</a></div><div>${base.art}</div></div>`
      case 'Account':
        return `<div class="uLine"><span class="avatar" style="--av:var(--lineA)">${msg("ICK")}</span><input aria-label="${msg("Name of operator")}" value="${msg("Maria K")}."></div>${toggle(msg("Notifications"))}`
    }
    throw Error(n)
  }
  function stepUI(i: number, values?: DOMStringMap) {
    return `<div class="uStack">${txt(`${msg("Step")} ` + (i + 1) + ' / 3', [msg("Pool name"), msg("Discs"), msg("Review")][i])}${bar(((i + 1) * 100) / 3)}${[`<input value="${esc(values?.pool || 'pool-01')}" aria-label="${msg("Pool name")}">`, pickOpt('drives', [msg("4 disk"), msg("6 disk")], values?.drives || msg("4 disk"), msg("Discs")), `<span>${esc(values?.pool || 'pool-01')} | ${values?.drives || msg("4 disk")}</span>`][i]}<div class="uRow">${i ? btn('step-back', msg("Get back"), '', 'plain') : ''}${btn('step-next', i === 2 ? msg("Create") : msg("Next"))}</div></div>`
  }
  function swapPick(el: HTMLElement) {
    const others = el.parentElement!.querySelectorAll<HTMLElement>('[aria-pressed]')
    others.forEach((e) => e.setAttribute('aria-pressed', String(e === el)))
  }
  function clearWidget(host: HTMLElement) {
    let n = host.dataset.id
    host.querySelector<HTMLElement>('.scene')!.innerHTML = runtime.widgets.widget(n!, host.classList.contains('large'))
    initializeControls()
  }
  return { complexWidget, editSample, clearWidget, swapPick, stepUI, initializeControls }
}
