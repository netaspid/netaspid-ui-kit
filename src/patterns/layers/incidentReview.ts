import type { Runtime } from '../runtime'

export function createIncidentReview(runtime: Runtime) {
  const { msg, chip, colors, drawAll } = runtime.surface
  const incidentLog: [number, string, string][] = [
    [0, msg("Staffing"), msg("Queue within base load.")],
    [6, msg("Growth in delay"), msg("Background synchronization has begun.")],
    [11, msg("Threshold exceeded"), msg("Delay higher 80 ms, peak.")],
    [18, msg("Weight down"), msg("The queue decreases after transferring the task.")],
    [26, msg("Reconstruction"), msg("Values returned to normal range.")],
  ]
  const incidentSeries = [
    12, 13, 16, 14, 13, 14, 33, 45, 46, 61, 73, 91, 103, 95, 98, 91, 93, 89, 72, 65, 58, 50, 45, 38, 33, 30,
    17, 14, 12, 16, 13,
  ]
  const timeLabel = (m: number) => '12:' + runtime.cards.num2(m)
  runtime.scenes.factories.IncidentReview = () => ({ point: 11, ack: false, closed: false })
  runtime.scenes.renderers.IncidentReview = (s) => {
    const k = incidentLog.filter((x) => x[0] <= s.point).length - 1,
      active = incidentLog[k],
      x = 10 + s.point * 10
    const graph = runtime.graphics.svgGraph(
      runtime.graphics.baseGrid() +
        runtime.graphics.svgPath('M10 28H310', 'var(--warnP)', 1, 'none', 'stroke-dasharray="4 4"') +
        runtime.graphics.svgPath(
          incidentSeries.map((v, i) => (i ? 'L' : 'M') + (10 + i * 10) + ' ' + (108 - v)).join(' '),
          'var(--hi)',
          2,
        ) +
        runtime.graphics.svgPath('M' + x + ' 4V108', 'var(--muted)', 1) +
        runtime.graphics.cir(x, 108 - incidentSeries[s.point], 4, 'var(--hi)') +
        runtime.graphics.words('12:00', 6, 124, 'start') +
        runtime.graphics.words('12:15', 160, 124) +
        runtime.graphics.words('12:30', 314, 124, 'end'),
      msg("Delay for 30 minute"),
    )
    return (
      runtime.cards.spacedRow(
        runtime.cards.rowGroup(
          '<b>INC-142</b>',
          s.closed ? chip(msg("Closed")) : s.ack ? chip(msg("Copy that"), 'neutral') : chip(msg("Open"), 'warn'),
        ),
        runtime.cards.rowGroup(
          runtime.cards.act('ack', msg("Accept"), 'check', 'plain', s.ack),
          runtime.cards.act('close', msg("Closing the incident"), 'approval', '', !s.ack || s.closed || k !== 4),
        ),
      ) +
      `<div class="labSplit wideL">${runtime.cards.panelBox(
        msg("Delay p99"),
        runtime.cards.statistics(
          runtime.cards.cell(msg("Courier"), timeLabel(s.point)),
          runtime.cards.cell(msg("Response"), incidentSeries[s.point] + ` ${msg("ms")}`),
          runtime.cards.cell(msg("Thread"), msg("80 ms")),
        ) +
          graph +
          `<input type="range" min="0" max="30" value="${s.point}" data-lab-range aria-label="${msg("Minute of incident")}">` +
          runtime.cards.tape([
            [msg("Norma"), 6, colors[1]],
            [msg("Growth"), 5, colors[2]],
            [msg("Peak"), 7, 'var(--badP)'],
            [msg("Decline"), 8, colors[0]],
            [msg("Norma"), 4, colors[1]],
          ]),
      )}${runtime.cards.panelBox(msg("Developments"), drawAll(incidentLog, ([m, label], j) => runtime.cards.toggleAction('point:' + m, runtime.cards.rowGroup(timeLabel(m), label), j === k, 'docL')) + `<div class="labQuote">${active[2]}</div><small>${msg("To close, take the signal and check for recovery")}.</small>`)}</div>`
    )
  }
  runtime.scenes.actions.IncidentReview = (s, a, v) => {
    if (a === 'point') s.point = +v
    if (a === 'ack') s.ack = true
    if (a === 'close' && s.ack && s.point >= 26) s.closed = true
  }
  const panelNames = [msg("Reading"), msg("Recording"), msg("Capacity"), msg("Status of nodes")]
  const panelIcons = ['line-chart', 'wave', 'donut', 'server']
  return { panelNames }
}
