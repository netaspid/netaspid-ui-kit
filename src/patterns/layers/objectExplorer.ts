import type { Runtime } from '../runtime'
import type { Child, Pool, SceneStates } from '../model'
import { esc, icon, pick } from './surface'

export function createObjectExplorer(runtime: Runtime) {
  const { table, msg, chip, txt, drawAll, bar, range, openDialog, q, popup, notify } = runtime.surface
  const scrollableTable = (head: Child[], rows: Child[][]) => `<div class="labScroll">${table(head, rows)}</div>`
  const freeCapacity = (p: Pool) => p.total - p.data - p.res
  runtime.scenes.factories.ObjectExplorer = () => ({
    id: 0,
    tab: 0,
    view: 0,
    checks: [0, 1],
    pools: ['NVMe-01', 'Flash-02', 'Archive-A', 'Backup-B', 'ERP-east', 'Media'].map((name, i): Pool => {
      const used = [48, 38, 64, 15, 12, 22][i],
        half = Math.floor(used / 2)
      return {
        name,
        raid: ['10', '6', '6', '1', '5', '6'][i],
        total: [80, 48, 128, 40, 32, 64][i],
        res: [8, 4, 12, 5, 4, 6][i],
        data: used,
        vols: [
          ['data-' + i, half],
          ['db-' + i, used - half],
        ],
        event: [msg("Data reconciliation completed"), msg("Capacity check")],
        disks: [12, 10, 16, 2, 6, 8][i],
        locked: i === 3,
      }
    }),
  })
  const poolStatus = (p: Pool) =>
    p.locked
      ? chip(msg("Reading"), 'warn', 'lock')
      : freeCapacity(p) / p.total < 0.15
        ? chip(msg("Little space"), 'warn')
        : chip(msg("Available"))
  function poolDetail(s: SceneStates["ObjectExplorer"]) {
    const p = s.pools[s.id],
      free = freeCapacity(p)
    const pages = [
      () =>
        `${runtime.cards.spacedRow(`<b>${msg("Capacity distribution")}</b>`, p.total + ` ${msg("TiB")}`)}${runtime.cards.volumeTape(p.data, p.res, free)}<div class="ruleL"></div>${txt(msg("Type of protection"), 'RAID ' + p.raid)}${txt(msg("The latest"), p.event[0])}`,
      () =>
        scrollableTable(
          [msg("Volume"), msg("Size"), msg("Placement")],
          p.vols.map(([name, size]) => [esc(name), size + ` ${msg("TiB")}`, 'Thick']),
        ),
      () =>
        `<div class="stage bare" data-id="TimeSeries"><div class="scene">${runtime.charts.lineWidget('TimeSeries', true)}</div></div>`,
      () => drawAll(p.event, (t, k) => txt('#' + runtime.cards.num2(p.event.length - k), esc(t))),
      () =>
        txt('ID', 'P-' + runtime.cards.num2(s.id + 1)) +
        txt(msg("Owner"), s.id % 2 ? msg("Node B") : msg("Node A")) +
        txt(msg("Protection"), 'RAID ' + p.raid) +
        txt(msg("Total"), p.total + ` ${msg("TiB")}`) +
        txt(msg("Regime"), p.locked ? msg("Reading") : msg("Reading and writing")),
    ]
    return runtime.cards.panelBox(
      p.name,
      runtime.cards.statistics(
        runtime.cards.cell(msg("Busy"), Math.round((100 * (p.data + p.res)) / p.total) + ' %', msg("With a reserve")),
        runtime.cards.cell(msg("Available"), free + ` ${msg("TiB")}`, msg("Available")),
        runtime.cards.cell(msg("Discs"), p.disks, 'RAID ' + p.raid),
        runtime.cards.cell(msg("Tom"), p.vols.length, 'Thick'),
      ) +
        runtime.cards.spacedRow(poolStatus(p), runtime.cards.act('newvol', msg("Create a volume"), 'plus', '', p.locked || !free)) +
        runtime.cards.sceneTabs('tab', [msg("Summary"), msg("Tom"), 'IOPS', msg("Events"), msg("Properties")], s.tab) +
        pages[s.tab](),
      chip('P-' + runtime.cards.num2(s.id + 1), 'neutral', 'pool'),
    )
  }
  runtime.scenes.renderers.ObjectExplorer = (s) => {
    const records = s.pools.map((p, i) => [
      runtime.cards.toggleAction(
        'mark:' + i,
        icon(s.checks.includes(i) ? 'check' : 'plus'),
        s.checks.includes(i),
        'markL',
        `aria-label="${msg("Comparison")} ` + p.name + '"',
      ),
      runtime.cards.toggleAction('pick:' + i, p.name, s.id === i, 'pickL'),
      poolStatus(p),
      `<div class="poolFill">${bar((100 * freeCapacity(p)) / p.total)}${freeCapacity(p)} ${msg("TiB")}</div>`,
    ])
    let comp = s.checks.map((i) => s.pools[i])
    const compare =
      comp.length > 1
        ? scrollableTable(
            [msg("Parameter"), ...comp.map((p) => p.name)],
            [
              msg("Volume, TiB"),
              msg("Data, TiB"),
              msg("Available, TiB"),
              msg("Difference with the first, TiB"),
              msg("Protection"),
              msg("Discs"),
              msg("Tom"),
            ].map((m, i) => [
              m,
              ...comp.map(
                (p) =>
                  [
                    p.total,
                    p.data,
                    freeCapacity(p),
                    freeCapacity(p) - freeCapacity(comp[0]),
                    'RAID ' + p.raid,
                    p.disks,
                    p.vols.length,
                  ][i],
              ),
            ]),
          )
        : msg("Mark at least two pools with buttons in the first column.")
    const list = runtime.cards.panelBox(
      msg("Pools | 6"),
      scrollableTable([`<span title="${msg("Comparison")}">±</span>`, msg("Pool"), msg("Status"), msg("Available")], records),
      chip(`${msg("Selected")} ` + s.checks.length, 'neutral'),
    )
    return (
      runtime.cards.spacedRow(
        runtime.cards.sceneTabs('view', [msg("Nearby"), msg("In the column"), msg("Comparison")], s.view),
        `<small>Ctrl / Shift | ${msg("multiple-choice")}</small>`,
      ) +
      `<div class="${!s.view ? 'labSplit' : 'labStack'}">${list}${s.view === 2 ? runtime.cards.panelBox(msg("Pool comparison"), compare) : poolDetail(s)}</div>`
    )
  }
  runtime.scenes.actions.ObjectExplorer = (s, a, v, w, e) => {
    const p = s.pools[s.id],
      i = +v
    if (a === 'view' || a === 'tab') s[a] = i
    if (a === 'pick' && e.shiftKey) s.checks = range(1 + Math.abs(i - s.id)).map((j) => Math.min(i, s.id) + j)
    else if (a === 'mark' || (a === 'pick' && (e.ctrlKey || e.metaKey)))
      s.checks = s.checks.includes(i) ? s.checks.filter((k) => k !== i) : [...s.checks, i]
    else if (a === 'pick') {
      s.id = i
      if (s.view === 2) s.view = 0
    }
    if (a === 'newvol') {
      openDialog(
        `${msg("New volume")} | ` + p.name,
        `<div class="labStack"><label>${msg("Tom’s name")}<input id="volName" value="vol-${runtime.cards.num2(p.vols.length + 1)}" maxlength="32"></label><label>${msg("Size")}, ${msg("TiB")}<input id="volSize" type="number" min="1" max="${freeCapacity(p)}" value="1"></label>${txt(msg("Available"), freeCapacity(p) + ` ${msg("TiB")}`)}${runtime.cards.act('commitvol', msg("Create"), 'plus', '')}</div>`,
      )
      return false
    }
    if (a === 'commitvol') {
      const name = q<HTMLInputElement>('#volName').value.trim(),
        sz = +q<HTMLInputElement>('#volSize').value
      if (
        !/^[a-z\u0430-\u044f\u04510-9._-]{1,32}$/i.test(name) ||
        p.vols.some((v) => v[0].toLowerCase() === name.toLowerCase()) ||
        !Number.isInteger(sz) ||
        sz < 1 ||
        sz > freeCapacity(p) ||
        p.locked
      ) {
        q('#popstatus').textContent =
          `${msg("Specify a unique name without spaces and the entire size of")} 1 ${msg("to")} ` + freeCapacity(p) + ` ${msg("TiB")}`
        return false
      }
      p.vols.push([name, sz])
      p.data += sz
      p.event.unshift(`${msg("Created to")} ` + name + ' | ' + sz + ` ${msg("TiB")}`)
      popup.close()
      s.tab = 1
      notify(msg("Tom added"))
    }
  }
  return { scrollableTable }
}
