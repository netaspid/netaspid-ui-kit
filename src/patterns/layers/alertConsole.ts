import type { Runtime } from '../runtime'
import { icon, each } from './surface'

export function createAlertConsole(runtime: Runtime) {
  const { chip, msg, txt, bar } = runtime.surface
  runtime.scenes.factories.AlertConsole = () => ({
    id: 0,
    filter: 0,
    minute: 0,
    until: [0, 0, 0],
    acked: [false, false, false],
  })
  runtime.scenes.renderers.AlertConsole = (s) => {
    const i = s.id,
      silent = s.until[i] > s.minute,
      rows = runtime.sections.alerts
        .map((m, k) => [
          runtime.cards.toggleAction('alarm:' + k, m, s.id === k, 'pickL'),
          chip(['P2', 'P1', '?'][k], ['warn', 'bad', 'neutral'][k]),
          s.until[k] > s.minute ? msg("Pause") : s.acked[k] ? msg("Accepted") : msg("New"),
        ])
        .filter(
          (_, j) => !s.filter || (s.filter === 1 && j === 1) || (s.filter === 2 && s.until[j] > s.minute),
        )
    return (
      runtime.cards.spacedRow(
        runtime.cards.sceneTabs('filter', [msg("All"), msg("Critical"), msg("Pause")], s.filter),
        runtime.cards.rowGroup(msg("It’s gone | +") + s.minute + ` ${msg("min")}`, runtime.cards.act('tick', msg("+30 min"), 'clock')),
      ) +
      `<div class="labSplit">${runtime.cards.panelBox(msg("Signals"), rows.length ? runtime.objectExplorer.scrollableTable([msg("Source"), msg("Level"), msg("Notifications")], rows) : msg("No signals with this filter"), icon('bell'))}${runtime.cards.panelBox(runtime.sections.alerts[i], runtime.cards.spacedRow(chip(i === 2 ? msg("No data") : i === 1 ? msg("Critical") : msg("Attention"), i === 1 ? 'bad' : 'warn'), silent ? `${msg("More")} ` + (s.until[i] - s.minute) + ` ${msg("min")}` : msg("Alerts active")) + (i === 2 ? `<div class="labQuote">${msg("Source not responding")}. ${msg("Last measurement")} ` + (4 + s.minute) + ` ${msg("min")}.</div>` : txt(i ? msg("Response | threshold 180 ms") : msg("Loading | threshold 70 %"), i ? msg("210 ms") : '82 %') + bar(i ? 95 : 82, i ? 'var(--badP)' : 'var(--warnP)')) + runtime.cards.rowGroup(runtime.cards.act('ack', s.acked[i] ? msg("Accepted") : msg("Accept"), 'check', '', s.acked[i]), runtime.cards.act('mute', silent ? msg("Break the pause") : msg("Pause 30 min"), 'bell')) + txt(msg("On duty"), msg("Anna | 09 to 21 MSK")))}</div><div class="labSplit">${runtime.cards.panelBox(msg("Service API"), runtime.sections.uptime() + txt(msg("Budget SLO"), msg("28,08 min")))}${runtime.cards.panelBox(msg("Request chain"), runtime.sections.domainWidget('ServiceMap') + runtime.sections.domainWidget('TraceWaterfall'))}</div>`
    )
  }
  runtime.scenes.actions.AlertConsole = (s, a, v) => {
    if (a === 'alarm') s.id = +v
    if (a === 'mute') s.until[s.id] = s.until[s.id] > s.minute ? 0 : s.minute + 30
    if (a === 'tick') s.minute += 30
    if (a === 'ack') s.acked[s.id] = true
    if (a === 'filter') {
      s.filter = +v
      if (+v === 1) s.id = 1
      if (+v === 2)
        s.id = Math.max(
          0,
          s.until.findIndex((t) => t > s.minute),
        )
    }
  }
  const articles: string[][] = [
    [
      msg("Downtime networks"),
      'network',
      msg("Networks"),
      msg("The second way should be checked under load. In normal mode, the loss of communication may remain invisible."),
      msg("Match the port identifiers on each node and check the route from host to disk."),
      msg("Write down the switching time and compare it to the previous test."),
    ],
    [
      msg("How to read a delay schedule"),
      'pulse',
      msg("Data"),
      msg("Average value hides rare long requests. The percentile shows, what delay did the majority of requests have?."),
      msg("Select the peak interval and compare it with the change in queue length."),
      msg("Add to the graph markings of events from the magazine."),
    ],
    [
      msg("What’s taking up space in the bullet"),
      'pool',
      msg("Storage"),
      msg("The occupied area may include data, stand-up. Each of these layers has its own policy of freeing up space."),
      msg("To estimate the available volume, compare the physical pool and logical volumes."),
      msg("Put the reserve share in a separate segment of the scale."),
    ],
  ]
  return { articles }
}
