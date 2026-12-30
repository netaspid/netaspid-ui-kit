import type { Runtime } from '../runtime'
import type { WorkflowRow, WorkflowState } from '../model'
import type { DomainProfile } from '../Pattern'
import { icon, pick } from './surface'

export function createWorkflows(runtime: Runtime) {
  const { msg, drawAll } = runtime.surface
  function createWorkflowState(d: DomainProfile): WorkflowState {
    const rows = runtime.compositions.profileRows(d)
    return {
      rows,
      ix: 0,
      sel: 0,
      unit: 1,
      track: [],
      hist: [],
      checks: [[], [1], [0, 1, 2]],
      busy: [-1, -1, 2],
      assigned: [0, 0, d.base],
      cap: 3 * d.base,
      cut: d.base,
      done: [false, false, true],
    }
  }
  function renderWorkflow(d: DomainProfile, s: WorkflowState) {
    const { ix: i, rows, sel: k, done } = s,
      r = rows[i],
      val = (v: number) => runtime.compositions.formatMeasure(d, v),
      status = (y: WorkflowRow) => runtime.primitives.statusPill(d.stages[y.p], [2, 3, 1][y.p]),
      rest = s.cap - s.assigned.reduce((a, b) => a + b, 0),
      stats = runtime.cards.statistics(
        runtime.cards.cell(d.name, r.name, r.id, d.ic),
        runtime.cards.cell(d.measure, val(r.v), runtime.recordModel.owners[i], 'user'),
        runtime.cards.cell(
          d.type === 'quota' ? msg("Available") : msg("Phase"),
          d.type === 'quota' ? val(rest) : d.stages[r.p],
          s.track.length + ` ${msg("changes")}.`,
          'clock',
        ),
      ),
      pick = runtime.cards.panelBox(
        msg("Facilities"),
        runtime.primitives.stack(
          ...rows.map((t, j) =>
            runtime.cards.toggleAction('obj:' + j, runtime.recordViews.splitRow(runtime.primitives.inlineGroup(runtime.primitives.marker('', j, d.ic), t.name), status(t)), i === j, 'btnobj3'),
          ),
        ),
      ),
      check = s.checks[i],
      current = done[i],
      p = r.p
    let content = '',
      blocked = false,
      desc = '',
      cta = d.verb
    const update = (cmd: string, v: number, lo: number, hi: number) =>
      runtime.primitives.inlineGroup(
        runtime.cards.act(cmd + ':-1', '', 'minus', 'plain tiny', v <= lo, `aria-label="${msg("Decrease")}"`),
        '<b>' + val(v) + '</b>',
        runtime.cards.act(cmd + ':1', '', 'plus', 'plain tiny', v >= hi, `aria-label="${msg("Increase")}"`),
      )
    if (d.type === 'slots') {
      content =
        runtime.primitives.headerRow(msg("Time to start"), runtime.primitives.mutedText(msg("16 December | MSK"))) +
        `<div class="slots3">${drawAll(runtime.compositions.timeSlots, (t, j) => runtime.cards.toggleAction('slot:' + j, runtime.primitives.stack('<b>' + t + '</b>', runtime.primitives.mutedText(s.busy.includes(j) ? msg("Busy") : msg("Available"))), j === k, 'btnobj3'))}</div>`
      blocked = s.busy.includes(k)
      desc = blocked
        ? msg("This time is busy. Choose another slot.")
        : `${msg("Beginning in")} ` + runtime.compositions.timeSlots[k] + (s.busy[i] >= 0 ? ` | ${msg("transference")} ` + runtime.compositions.timeSlots[s.busy[i]] : '')
    } else if (d.type === 'review') {
      content =
        runtime.recordViews.splitRow(
          runtime.inputs.numberLabel(r.v, d.unit),
          icon('right'),
          runtime.inputs.numberLabel(r.v + 1, d.unit),
          runtime.primitives.progressRing(Math.round((check.length * 100) / 3)),
        ) +
        runtime.primitives.stack(
          ...[msg("Requisites verified"), msg("Verified value «") + d.measure + '»', msg("Applications in place")].map(
            (t, j) =>
              runtime.cards.toggleAction(
                'tick3:' + j,
                runtime.primitives.inlineGroup(icon(check.includes(j) ? 'success' : 'pending'), t),
                check.includes(j),
                'btnobj3',
                'aria-disabled="' + current + '"',
              ),
          ),
        )
      blocked = current || check.length !== 3
      desc = current
        ? msg("Verification completed")
        : check.length === 3
          ? msg("Can we agree?")
          : `${msg("It remains to be checked")} | ` + (3 - check.length)
    } else if (d.type === 'watch') {
      content =
        runtime.compositions.pairLabel(msg("Signal threshold"), update('cut', s.cut, 1, d.base * 3)) +
        `<div class="graphBox3">${thresholdSignal(r, s.cut, d)}</div>`
      blocked = current || r.v <= s.cut
      desc = current
        ? msg("Signal processed")
        : r.v <= s.cut
          ? msg("Within the threshold")
          : `${msg("Exceeding by")} ` + val(r.v - s.cut)
    } else if (d.type === 'quota') {
      content =
        runtime.primitives.stack(
          ...rows.map((t, j) =>
            runtime.primitives.stack(runtime.compositions.pairLabel(t.name, '<b>' + val(s.assigned[j]) + '</b>'), runtime.primitives.meter(s.assigned[j], s.cap, j)),
          ),
        ) +
        runtime.compositions.pairLabel(msg("Add"), update('unit', s.unit, 1, s.cap + 1)) +
        runtime.cards.sceneTabs('amount', ['1', msg("Half half"), msg("All the rest"), msg("Over the limit")], s.sel)
      blocked = s.unit > rest
      desc = blocked ? `${msg("Not enough")}. ${msg("Residue")} ` + val(rest) : `${msg("After delivery, it will remain")} ` + val(rest - s.unit)
    } else if (d.type === 'flow') {
      content = `<div class="flowboard3">${drawAll(d.stages, (t, j) => runtime.inputs.frame(runtime.primitives.stack(runtime.primitives.statusPill(t, j), drawAll(rows, (t, b) => (t.p === j ? runtime.cards.toggleAction('obj:' + b, runtime.primitives.stack(runtime.primitives.marker('', b, d.ic), t.name, runtime.primitives.mutedText(runtime.recordModel.owners[b])), i === b, 'btnobj3') : '')) || runtime.primitives.mutedText(msg("It’s empty")))))}</div>`
      blocked = p === 2
      desc = blocked ? msg("Stages completed") : `${msg("Next stage")} | ` + d.stages[p + 1]
    } else {
      content =
        runtime.graphics.svgGraph(
          runtime.graphics.svgPath('M30 90C130 -80 150 190 288 42', 'var(--line)', 9) +
            runtime.graphics.svgPath(
              ['M30 90L30 90', 'M30 90C80 5 130 58 154 78', 'M30 90C130 -80 150 190 288 42'][p],
              runtime.primitives.accentColor(1),
              5,
            ) +
            [
              [30, 90],
              [154, 78],
              [288, 42],
            ]
              .map(
                ([x, y], j) =>
                  runtime.graphics.cir(x, y, 13, j <= p ? runtime.primitives.accentColor(1) : 'var(--line)') +
                  runtime.graphics.words(j + 1, x, y + 4, 'middle', j <= p ? 'white' : 'var(--fg)'),
              )
              .join(''),
          msg("Route"),
        ) + runtime.recordViews.splitRow(...d.stages.map((t, j) => runtime.primitives.statusPill(t, j <= p ? 1 : 2)))
      blocked = p === 2
      desc = blocked ? msg("Route complete") : `${msg("Next")} | ` + d.stages[p + 1]
    }
    return `<div class="suite3">${stats}<div class="work3">${pick}${runtime.cards.panelBox(r.name, runtime.primitives.stack(content, runtime.recordViews.splitRow(runtime.primitives.mutedText(desc), runtime.cards.act('perform', cta, 'check', '', blocked))), status(r))}</div>${runtime.cards.panelBox(msg("Recent developments"), s.track.length ? runtime.primitives.stack(...s.track.slice(0, 4).map((text, j) => runtime.recordViews.splitRow(runtime.primitives.inlineGroup(runtime.primitives.marker('', 1, 'check'), text), runtime.primitives.mutedText('№ ' + (s.track.length - j))))) : runtime.primitives.mutedText(msg("No change yet")), runtime.cards.act('revert3', msg("Cancel"), 'undo', 'plain', !s.hist.length))}</div>`
  }
  function thresholdSignal(r: WorkflowRow, cut: number, d: DomainProfile) {
    let vs = runtime.inputs.sparkValues(r.v).map((v, j) => (j === 15 ? r.v : Math.round(((v + 45) * r.v) / 115))),
      h = 112 / Math.max(...vs, cut, 1),
      p = vs.map((v, j) => [14 + j * 19, 129 - h * v])
    return runtime.graphics.svgGraph(
      runtime.graphics.svgPath('M12 ' + (129 - cut * h) + 'h294', runtime.primitives.accentColor(3), 1.6, 'none', 'stroke-dasharray="4 5"') +
        runtime.graphics.svgPath('M' + p.join(' L'), runtime.primitives.accentColor(0), 2.6) +
        drawAll(p, ([x, y], j) => runtime.graphics.cir(x, y, 3, vs[j] > cut ? runtime.primitives.accentColor(4) : runtime.primitives.accentColor(0))) +
        runtime.graphics.words(runtime.compositions.formatMeasure(d, cut), 310, 122 - cut * h, 'end'),
      d.measure,
      148,
    )
  }
  function applyWorkflowAction(d: DomainProfile, s: WorkflowState, a: string, v: string) {
    let j = +v,
      i = s.ix,
      r = s.rows[i],
      k = s.sel,
      rest = s.cap - s.assigned.reduce((a, b) => a + b, 0)
    if (a === 'obj') {
      s.ix = j
      return
    }
    if (a === 'slot') {
      s.sel = j
      return
    }
    if (a === 'tick3' && !s.done[i]) {
      let ar = s.checks[i]
      s.checks[i] = ar.includes(j) ? ar.filter((b) => b !== j) : ar.concat(j)
      return
    }
    if (a === 'amount') {
      s.sel = j
      s.unit = [1, Math.ceil(rest / 2) || 1, Math.max(1, rest), rest + 1][j]
      return
    }
    if (a === 'cut' || a === 'unit') {
      s[a] = Math.max(1, Math.min(s[a] + j, a === 'cut' ? s.cap : s.cap + 1))
      s.sel = -1
      return
    }
    if (a === 'revert3' && s.hist.length) {
      Object.assign(s, s.hist.pop())
      return
    }
    if (a !== 'perform') return
    const prev = JSON.parse(JSON.stringify({ ...s, hist: undefined }))
    let msg = ''
    switch (d.type) {
      case 'slots':
        if (s.busy.includes(k)) return
        s.busy[i] = k
        msg = runtime.compositions.timeSlots[k]
        break
      case 'review':
        if (s.done[i] || s.checks[i].length < 3) return
        s.done[i] = true
        r.v++
        break
      case 'watch':
        if (s.done[i] || r.v <= s.cut) return
        s.done[i] = true
        msg = runtime.compositions.formatMeasure(d, r.v)
        break
      case 'quota':
        if (s.unit < 1 || s.unit > rest) return
        s.assigned[i] += s.unit
        msg = '+' + runtime.compositions.formatMeasure(d, s.unit)
        break
      default:
        if (r.p === 2) return
    }
    r.p = ['flow', 'delivery'].includes(d.type) ? r.p + 1 : 2
    s.hist.push(prev)
    s.track.unshift(r.name + ' | ' + d.stages[r.p] + (msg ? ' | ' + msg : ''))
  }
  return { createWorkflowState, renderWorkflow, applyWorkflowAction }
}
