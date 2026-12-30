import type { Runtime } from '../runtime'
import type { Panel, SceneStates } from '../model'
import { esc, icon } from './surface'

export function createDashboardStudio(runtime: Runtime) {
  const { drawAll, fixedWrite, fixedRead, msg, txt, chip, bar, saveAs, asJSON, q, openDialog, popup } = runtime.surface
  runtime.scenes.factories.DashboardStudio = () => ({
    ...runtime.boards.createHistory(),
    values: runtime.incidentReview.panelNames.map((title, k) => ({
      k,
      title,
      wide: false,
      tall: false,
      hidden: false,
      color: ['#3975f6', '#15ad97', '#845adb', '#ca843c'][k],
      mode: 0,
    })),
    period: 1,
  })
  function dashboardPanel(s: SceneStates["DashboardStudio"], p: Panel) {
    const { k, color, mode } = p,
      opt = {
        ...runtime.charts.trendOpts('SharedCursor', k ? 'b' : 'a', !p.tall),
        minutes: [15, 60, 360][s.period],
        accent: color,
      }
    if (k < 2)
      return mode
        ? runtime.graphics.svgGraph(
            drawAll((k ? fixedWrite : fixedRead).slice(0, 32), (v, i) =>
              runtime.graphics.rect(2 + i * 10, 74 - v * 0.7, 7, v * 0.7, color),
            ),
            k ? msg("Recording") : msg("Reading"),
            76,
          )
        : runtime.charts.plot('SharedCursor', opt)
    if (k === 2)
      return mode
        ? runtime.cards.statistics(runtime.cards.cell(msg("Data"), msg("66 TB")), runtime.cards.cell(msg("Reserve"), msg("18 TB")), runtime.cards.cell(msg("Available"), msg("12 TB")))
        : runtime.charts.ring(true)
    return mode
      ? runtime.cards.statistics(runtime.cards.cell(msg("Available"), '2 / 2', msg("node")))
      : ['A', 'B'].map((l, i) => txt(`${msg("Node")} ` + l, chip(msg("Available"))) + bar(i ? 53 : 74, color)).join('')
  }
  function exportLayout(s: SceneStates["DashboardStudio"]) {
    return { periodMinutes: [15, 60, 360][s.period], panels: s.values, version: 1 }
  }
  runtime.scenes.renderers.DashboardStudio = (s) => {
    const hidden = s.values.filter((v) => v.hidden)
    return (
      runtime.cards.spacedRow(
        runtime.cards.rowGroup(
          runtime.cards.sceneTabs('period', [msg("15 min"), msg("1 h"), msg("6 h")], s.period),
          runtime.cards.act('zoomreset', msg("Scale resetting"), 'zoom-out', 'plain'),
        ),
        runtime.cards.rowGroup(runtime.boards.historyControls(s), runtime.cards.act('json', 'JSON', 'download', '')),
      ) +
      `<div class="dashL">${drawAll(s.values, (p, i) =>
        p.hidden
          ? ''
          : `<section class="labBox ${p.wide ? 'wide' : ''} ${p.tall ? 'tall' : ''}" data-dest="${i}"><div class="dashHead" draggable="true" data-move="${i}">${runtime.cards.rowGroup(icon('grip'), '<b>' + esc(p.title) + '</b>')}${runtime.cards.rowGroup(
              ...[
                ['swap', msg("Higher")],
                ['expand', msg("Width")],
                ['maximize', msg("Height")],
                ['sliders', msg("Set up")],
                ['eye-off', msg("Hide")],
              ].map(([ic, t], j) =>
                runtime.cards.act(
                  ['up', 'wide', 'tall', 'edit', 'hide'][j] + ':' + i,
                  '',
                  ic,
                  'tiny ghost',
                  false,
                  `title="${t}" aria-label="${t} | ${esc(p.title)}"`,
                ),
              ),
            )}</div><div class="dashBody">${dashboardPanel(s, p)}</div>${runtime.cards.spacedRow('<small>' + [msg("k. IOPS"), msg("k. IOPS"), msg("Capacity"), msg("Loading CPU")][p.k] + '</small>', '<small>' + [msg("15 min"), msg("1 h"), msg("6 h")][s.period] + '</small>')}</section>`,
      )}</div>` +
      (hidden.length
        ? runtime.cards.rowGroup(msg("Return"), ...hidden.map((p) => runtime.cards.act('show:' + s.values.indexOf(p), esc(p.title), 'plus')))
        : '') +
      `<small>${msg("Select the interval on the line")}. ${msg("Double-click will return the original scale")}. ${msg("Transfer panels by headlines")}.</small>`
    )
  }
  runtime.scenes.actions.DashboardStudio = (s, a, v, w) => {
    const i = +v,
      p = s.values[i]
    if (a === 'period') s.period = i
    else if (a === 'undo' || a === 'redo') runtime.boards.navigateHistory(s, a)
    else if (a === 'json') {
      saveAs(asJSON(exportLayout(s)), 'dashboard.json')
      return false
    } else if (a === 'zoomreset') {
      const plot = q('#labRoot .plot')
      if (plot) runtime.charts.zoomStage(plot)
      return false
    } else if (a === 'edit') {
      openDialog(
        msg("Panel parameters"),
        `<div class="labStack"><label>${msg("Heading")}<input id="pTitle" value="${esc(p.title)}" maxlength="36"></label><label>${msg("Species")}<select id="pType">${drawAll(p.k < 2 ? [msg("Line"), msg("Columns")] : p.k === 2 ? [msg("The Ring"), msg("Numbers")] : [msg("List"), msg("Summary")], (x, j) => `<option ${p.mode === j ? 'selected' : ''}>${x}</option>`)}</select></label>${p.k === 2 ? '' : `<label>${msg("Accent")}<input type="color" value="${p.color}" id="pAccent"></label>`}${runtime.cards.act('panel:' + i, msg("Apply"), 'check', '')}</div>`,
      )
      return false
    } else if (a === 'panel') {
      runtime.boards.updateHistory(s, (arr) =>
        Object.assign(arr[i], {
          title: q<HTMLInputElement>('#pTitle').value.trim() || runtime.incidentReview.panelNames[p.k],
          mode: q<HTMLSelectElement>('#pType').selectedIndex,
          color: q<HTMLInputElement>('#pAccent')?.value || p.color,
        }),
      )
      popup.close()
    } else if (a === 'move' || a === 'up') {
      if (a === 'move' && i === +w) return false
      runtime.boards.updateHistory(s, (arr) => {
        let j = a === 'move' ? +w : i - 1
        while (a === 'up' && j >= 0 && arr[j].hidden) j--
        if (j < 0) j = arr.length - 1
        ;[arr[i], arr[j]] = [arr[j], arr[i]]
      })
    } else
      runtime.boards.updateHistory(s, (arr) => {
        if (a === 'hide' || a === 'show') arr[i].hidden = a === 'hide'
        else if (a === 'wide' || a === 'tall') arr[i][a] = !arr[i][a]
      })
  }

  const profileDefault = (): SceneStates['WorkspaceStudio'] => ({
    id: 0,
    items: [
      {
        style: 'enterprise',
        theme: 'graphite',
        accent: '#3975fc',
        size: 14,
        radius: 4,
        height: 32,
        locked: false,
        keys: 'Ctrl + K',
        detail: true,
      },
      {
        style: 'material',
        theme: 'light',
        accent: '#7e48c8',
        size: 16,
        radius: 18,
        height: 48,
        locked: false,
        keys: 'Ctrl + J',
        detail: false,
      },
    ],
  })
  return { profileDefault }
}
