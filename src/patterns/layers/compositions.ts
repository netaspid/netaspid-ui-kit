import type { Runtime } from '../runtime'
import type { Child, ControlState, WorkflowRow, Composition } from '../model'
import type { DomainProfile } from '../Pattern'
import { icon, pick } from './surface'

export function createCompositions(runtime: Runtime) {
  const { locale, msg, drawAll, range, linkTo, saveAs, asJSON } = runtime.surface
  const profileRows = (d: DomainProfile) =>
    d.names.map((name, j) => ({
      name,
      v: Math.max(1, Math.round(d.base * [1, 1.42, 0.58][j])),
      p: j,
      owner: j,
      id: d.code.toUpperCase().slice(0, 3) + ' / ' + (407 + j),
    }))
  const timeSlots = ['09:00', '10:30', '12:00', '14:00', '16:30', '18:00']
  const formatMeasure = (d: DomainProfile, n: number) => n.toLocaleString(locale) + ' ' + d.unit
  function renderComposition(o: Composition, s: ControlState): string {
    const d = o.domain,
      [m] = o.recipe,
      { i, k, x, set } = s,
      rows = profileRows(d),
      r = rows[i],
      text = (v: number) => formatMeasure(d, v),
      stage = (v: number) => runtime.primitives.statusPill(d.stages[v], [2, 3, 1][v]),
      row = (z: WorkflowRow) => runtime.recordViews.splitRow(runtime.primitives.inlineGroup(runtime.primitives.marker('', z.p, d.ic), z.name), '<b>' + text(z.v) + '</b>'),
      stat = (z: WorkflowRow) =>
        runtime.recordViews.splitRow(
          runtime.primitives.stack(runtime.primitives.mutedText(d.measure), runtime.inputs.numberLabel(z.v, d.unit)),
          runtime.primitives.miniChart(runtime.inputs.sparkValues(z.v, k), z.p, k === 1 ? 'bar' : 'line'),
        ),
      sel = runtime.picker.pickerField(
        'i',
        d.names,
        i,
        d.ic,
        d.name,
        rows.map((z) => z.id + ' | ' + d.stages[z.p]),
      ),
      chips = runtime.recordViews.tabList('i', d.names, i),
      head = runtime.primitives.headerRow(d.name, runtime.primitives.mutedText(r.id)),
      pick = () => runtime.recordViews.splitRow(sel, stage(r.p)),
      next = () => runtime.primitives.iconAction('next', 'right', msg("Next up")),
      pr = () => runtime.recordViews.splitRow(runtime.primitives.iconAction('prev', 'left', msg("Previous")), runtime.primitives.mutedText(i + 1 + ' / 3'), next()),
      clicker = runtime.primitives.actionButton('x', x ? msg("Return") : d.verb, x ? 'undo' : 'check', x ? '' : 'solid3'),
      data = runtime.inputs.sparkValues(r.v, k),
      mark = () => runtime.primitives.statusPill(x ? msg("Done") : msg("Draft"), x ? 1 : 2),
      z = (j: number) => runtime.inputs.choiceButton('i:' + j, d.names[j], j === i),
      val = Math.max(0, Number(s.vals.sum ?? d.base)),
      input = () =>
        `<label class="unit3">${runtime.inputs.inputField(s, 'sum', d.base, d.measure, 'number', 'min="0" max="9999999" step="1"')}<b>${d.unit}</b></label>`,
      chosen = rows.filter((v) => set.includes(v.p)),
      total = chosen.reduce((a, b) => a + b.v, 0),
      weight = Math.round((100 * r.v) / Math.max(...rows.map((y) => y.v))),
      keys = (key: string, icon: string) => runtime.picker.pickerField(key, runtime.recordModel.owners, s.person ?? 1, icon, msg("Responsible"))
    switch (m) {
      case 'finder':
        return runtime.primitives.stack(head, sel, runtime.inputs.frame(row(r) + runtime.primitives.meter(weight)))
      case 'identity':
        return runtime.primitives.stack(
          runtime.recordViews.splitRow(runtime.primitives.inlineGroup(runtime.primitives.marker('', i, d.ic), runtime.primitives.stack('<b>' + r.name + '</b>', runtime.primitives.mutedText(r.id))), stage(r.p)),
          stat(r),
          pr(),
        )
      case 'facet':
        return runtime.primitives.stack(head, runtime.recordViews.tabList('i', d.stages, i), row(r), runtime.primitives.meter(weight, 100, i))
      case 'action':
        return runtime.primitives.stack(pick(), runtime.inputs.frame(runtime.recordViews.splitRow(mark(), clicker)))
      case 'assign':
        return runtime.primitives.stack(
          pick(),
          runtime.recordViews.splitRow(runtime.primitives.mutedText(msg("Responsible")), keys('person', 'user')),
          runtime.recordViews.splitRow(runtime.primitives.marker(runtime.recordModel.owners[s.person ?? 1], s.person ?? 1), runtime.recordModel.owners[s.person ?? 1], clicker),
        )
      case 'metric':
        return runtime.primitives.stack(pick(), stat(r), runtime.recordViews.tabList('k', [msg("Days"), msg("Week"), msg("A month")], k))
      case 'unit':
        return runtime.primitives.stack(
          head,
          runtime.recordViews.splitRow(runtime.primitives.mutedText(d.measure), input()),
          runtime.recordViews.splitRow(
            runtime.primitives.mutedText(msg("From the base value")),
            runtime.primitives.statusPill((val > d.base ? '+' : '') + (val - d.base) + ' ' + d.unit, val > d.base ? 3 : 1),
          ),
          runtime.primitives.meter(val, d.base * 2),
        )
      case 'limit':
        return runtime.primitives.stack(
          pairLabel(`${msg("Thread")} | ` + d.measure, input()),
          drawAll(rows, (t) =>
            runtime.recordViews.splitRow(
              t.name,
              runtime.primitives.meter(t.v, Math.max(1, val), t.v > val ? 4 : 1),
              runtime.primitives.statusPill(text(t.v), t.v > val ? 4 : 1),
            ),
          ),
        )
      case 'filter': {
        let filtered = rows.filter((t) => (k ? t.v <= val : t.v >= val))
        return runtime.primitives.stack(
          runtime.primitives.headerRow(d.measure, runtime.primitives.statusPill(filtered.length + ` ${msg("from")} 3`)),
          runtime.primitives.inlineGroup(runtime.picker.pickerField('k', [msg("At least"), msg("At most")], k, 'filter', msg("Filter conditions")), input()),
          drawAll(filtered, row) || runtime.primitives.actionButton('reset', msg("Reset"), 'refresh'),
        )
      }
      case 'bulk':
      case 'sum':
        return runtime.primitives.stack(
          runtime.primitives.headerRow(m === 'bulk' ? `${msg("Selected")} ` + set.length : d.measure, runtime.primitives.statusPill(text(total))),
          drawAll(rows, (y) =>
            runtime.recordViews.splitRow(
              runtime.primitives.inlineGroup(runtime.primitives.checkbox('set:' + y.p, set.includes(y.p), y.name), y.name),
              m === 'sum' ? runtime.primitives.meter(y.v, d.base * 2, y.p) : stage(x && set.includes(y.p) ? 2 : y.p),
            ),
          ),
          m === 'sum'
            ? runtime.inputs.segments(
                rows.map((z) => (set.includes(z.p) ? z.v : 0)),
                i,
              )
            : runtime.primitives.actionButton('x', x ? msg("Cancel") : d.verb, x ? 'undo' : 'check', 'solid3', set.length ? '' : 'disabled'),
        )
      case 'rank':
        return runtime.primitives.stack(
          runtime.primitives.headerRow(d.measure, runtime.primitives.iconAction('x', 'sort', msg("All right"))),
          drawAll(
            rows.slice().sort((a, b) => (a.v - b.v) * (x ? 1 : -1)),
            (r, j) =>
              runtime.primitives.stack(
                runtime.recordViews.splitRow(runtime.primitives.inlineGroup(runtime.primitives.mutedText('0' + (j + 1)), r.name), '<b>' + text(r.v) + '</b>'),
                runtime.primitives.meter(r.v, d.base * 1.5, r.p),
              ),
          ),
        )
      case 'split':
        return runtime.primitives.stack(
          pairLabel(d.measure, runtime.primitives.statusPill(Math.round((r.v / rows.reduce((t, y) => t + y.v, 0)) * 100) + '%', i)),
          runtime.inputs.segments(
            rows.map((y) => y.v),
            i,
          ),
          runtime.primitives.inlineGroup(drawAll(range(3), z)),
          row(r),
        )
      case 'compare':
        return runtime.primitives.stack(
          head,
          runtime.recordViews.splitRow(sel, runtime.picker.pickerField('k', d.names, s.k2 ?? 1, 'compare', msg("Comparison"))),
          stat(r),
          stat(rows[s.k2 ?? 1]),
          runtime.primitives.mutedText(`${msg("Difference")} | ` + text(Math.abs(r.v - rows[s.k2 ?? 1].v))),
        )
      case 'relation':
        return runtime.primitives.stack(
          pick(),
          runtime.recordViews.splitRow(
            runtime.primitives.stack(runtime.primitives.marker('', i, d.ic), r.name),
            icon('right'),
            runtime.primitives.stack(runtime.primitives.marker('', (i + 1) % 3, 'branch'), rows[(i + 1) % 3].name),
          ),
          runtime.inputs.frame(runtime.recordViews.splitRow(runtime.primitives.mutedText(`${msg("Connection")} | ` + runtime.recordModel.owners[i]), next())),
        )
      case 'trend':
        return runtime.primitives.stack(
          sel,
          runtime.graphs.renderGraph(['band', 'spark', 'control'][k], d.measure, k, r.v),
          runtime.recordViews.tabList('k', [msg("Forecast"), msg("The frequency"), msg("Boundaries")], k),
        )
      case 'log':
        return runtime.primitives.stack(
          chips,
          drawAll(d.stages.slice(0, i + 1), (stage, j) =>
            runtime.recordViews.splitRow(runtime.primitives.inlineGroup(runtime.primitives.marker('', j, 'event'), stage), runtime.primitives.mutedText(runtime.recordModel.owners[j] + ' | ' + timeSlots[j])),
          ),
          pr(),
        )
      case 'audit':
        return runtime.primitives.stack(
          pick(),
          runtime.recordViews.splitRow(
            runtime.inputs.frame(runtime.primitives.mutedText(msg("It was")) + runtime.inputs.numberLabel(r.v, d.unit)),
            icon('right'),
            runtime.inputs.frame(runtime.primitives.mutedText(msg("Stanet")) + runtime.inputs.numberLabel(x ? r.v : r.v + 1, d.unit)),
          ),
          runtime.recordViews.splitRow(mark(), runtime.primitives.actionButton('x', x ? msg("Return") : msg("Reject the editing"), x ? 'redo' : 'undo')),
        )
      case 'forecast':
        return runtime.primitives.stack(
          pick(),
          runtime.recordViews.splitRow(
            runtime.primitives.mutedText(msg("Periods")),
            runtime.primitives.inlineGroup(runtime.primitives.iconAction('dec', 'minus', msg("Less than"), s.q < 2), s.q, runtime.primitives.iconAction('inc', 'plus', msg("Greater than"), s.q >= 12)),
          ),
          runtime.recordViews.splitRow(
            runtime.inputs.numberLabel(r.v * s.q, d.unit),
            runtime.primitives.miniChart(
              range(12).map((j) => (j + 1) * r.v * (j < s.q ? 1 : 0.2)),
              i,
              'bar',
            ),
          ),
        )
      case 'report':
        return runtime.primitives.stack(
          runtime.recordViews.splitRow(runtime.primitives.mutedText(msg("Summary")), runtime.recordViews.tabList('k', [msg("Phase"), msg("Meaning")], k)),
          drawAll(rows, (t) => runtime.recordViews.splitRow(runtime.primitives.inlineGroup(runtime.primitives.marker('', t.p, d.ic), t.name), k ? text(t.v) : stage(t.p))),
          runtime.primitives.actionButton('export', msg("Save JSON"), 'download'),
        )
      case 'quality':
        return runtime.primitives.stack(
          pairLabel(`${msg("Verified")} ` + set.length + ` ${msg("from")} 3`, runtime.primitives.progressRing(Math.round((set.length * 100) / 3), runtime.primitives.accentColor(1))),
          drawAll(rows, (t) =>
            runtime.recordViews.splitRow(
              runtime.primitives.inlineGroup(runtime.primitives.checkbox('set:' + t.p, set.includes(t.p), t.name), t.name),
              runtime.primitives.statusPill(set.includes(t.p) ? msg("Verified") : msg("Waiting"), set.includes(t.p) ? 1 : 3),
            ),
          ),
        )
      case 'plan':
        return runtime.primitives.stack(
          pick(),
          runtime.recordViews.splitRow(runtime.primitives.mutedText(msg("Time")), runtime.picker.pickerField('k', timeSlots, k, 'clock', msg("Start"))),
          runtime.inputs.frame(runtime.recordViews.splitRow(runtime.primitives.inlineGroup(runtime.primitives.marker('', i, 'calendar'), timeSlots[k]), x ? runtime.primitives.statusPill(msg("In the plan"), 1) : clicker)),
          x ? runtime.primitives.actionButton('x', msg("Take it off"), 'undo') : '',
        )
      case 'matrix':
        return runtime.primitives.stack(
          head,
          `<div class="dmat3"><i></i>${d.stages.map(runtime.primitives.mutedText).join('')}${drawAll(rows, (y) => '<b>' + y.name + '</b>' + drawAll(range(3), (j) => runtime.inputs.choiceButton('cell:' + (y.p * 3 + j), '', i === y.p && k === j, y.p === j ? 'check' : 'minus', 'aria-label="' + y.name + ' | ' + d.stages[j] + '"')))}</div>`,
          runtime.recordViews.splitRow(r.name, stage(k)),
        )
      case 'handoff':
        return runtime.primitives.stack(
          sel,
          runtime.recordViews.splitRow(runtime.primitives.inlineGroup(runtime.primitives.marker(runtime.recordModel.owners[i], i), icon('right'), runtime.primitives.marker(runtime.recordModel.owners[(i + 1) % 3], (i + 1) % 3)), clicker),
          runtime.inputs.frame(runtime.recordViews.splitRow(runtime.primitives.mutedText(msg("Owner")), runtime.recordModel.owners[(i + +x) % 3])),
        )
      default:
        return renderSubcontrol(o, s, rows, r, pick)
    }
  }
  const pairLabel = (s: Child, t: Child) => runtime.recordViews.splitRow(runtime.primitives.mutedText(s), t)
  function renderSubcontrol(o: Composition, s: ControlState, rows: WorkflowRow[], r: WorkflowRow, pick: () => string): string {
    const d = o.domain,
      { i, k, x } = s,
      m = o.recipe[0],
      arr = d.stages,
      sub = Number(m.slice(-1)),
      v = r.v,
      measure = d.measure,
      src = d.names,
      step = (type: string, arr: string[]) => runtime.recordViews.tabList(type, arr, k),
      power = () => runtime.primitives.actionButton('x', x ? msg("Return") : d.verb, x ? 'undo' : 'check', 'solid3')
    const presets: Record<DomainProfile['type'], [string, string, string[]][]> = {
      slots: [
        ['picker', msg("Time"), timeSlots],
        ['calendar', msg("December 2026"), []],
        ['multi', msg("Recurrence"), [msg("Mon"), msg("Wed"), msg("Fri"), msg("Sat")]],
        ['history', msg("Loading"), timeSlots.map((t) => t.slice(0, 2))],
        ['map', msg("Premises"), [msg("Hall 1"), msg("Hall 2"), msg("Hall 3")]],
        ['qty', msg("Number of seats"), ['users']],
      ],
      delivery: [
        ['map', msg("Route"), arr],
        ['path', msg("Pathway"), arr],
        ['matrix', msg("Place"), ['parcel']],
        ['choice', msg("Priority"), [msg("Usually"), msg("Urgently")]],
        ['reorder', msg("Stops"), arr],
        ['qty', msg("Places"), ['parcel']],
      ],
      flow: [
        ['path', msg("Transition"), arr],
        ['reorder', msg("Queue"), src],
        ['history', msg("Deadline"), [msg("Mon"), msg("Tue"), msg("Wed"), msg("Thu"), msg("Fri")]],
        ['choice', msg("Priority"), ['P1', 'P2', 'P3']],
        ['team', msg("Team"), runtime.recordModel.owners],
        ['wizard', msg("Master"), arr],
      ],
      review: [
        ['diff', measure, [formatMeasure(d, v), formatMeasure(d, v + 1)]],
        ['tri', msg("Review"), [msg("Number"), msg("Contents"), msg("Deadline")]],
        ['mention', msg("Editing"), runtime.recordModel.owners],
        ['confirm', d.verb, ['approval']],
        ['format', msg("Note"), [msg("Bold"), msg("Italic"), msg("Line")]],
        ['person', msg("Expert"), runtime.recordModel.owners],
      ],
      quota: [
        ['qty', msg("Packages"), [d.ic]],
        ['range', msg("Share"), ['50', '%']],
        ['dual', msg("Boundaries"), ['10', '80']],
        ['stacks', msg("Structure"), src],
        ['dial', msg("Limit"), ['65', '%']],
        ['choice', msg("Action"), [msg("Request"), msg("Reserve"), msg("Pickup")]],
      ],
      watch: [
        ['matrix', msg("Map"), [d.ic]],
        ['dial', msg("Thread"), ['46', '%']],
        ['scan', measure, [String(v), d.unit]],
        ['history', msg("Measurement"), ['09', '10', '11', '12', '13']],
        ['multi', msg("Signals"), ['SMS', msg("Chat"), msg("Mail")]],
        ['net', msg("Links"), [d.ic]],
      ],
    }
    const inner = presets[d.type][sub],
      innerState = (s.inner ??= runtime.inputs.createControlState())
    innerState.options = inner[2]
    return runtime.primitives.stack(
      pick(),
      `<div class="sub3">${runtime.inputs.renderControl(...inner, innerState, o.name)}</div>`,
      runtime.recordViews.splitRow(
        runtime.primitives.mutedText(d.name),
        `<a class="bt3 bare3" href="${linkTo('item-' + d.code + 'Scene')}">${icon('expand')}${msg("Scenario")}</a>`,
      ),
    )
  }
  function applyCompositionAction(o: Composition, s: ControlState, act: string, j: number) {
    const m = o.recipe[0],
      d = o.domain
    if (act === 'i' || act === 'k' || act === 'person') {
      s[act] = j
      s.x = false
      if (m === 'compare' && act === 'k') s.k2 = j
      if (act === 'i') s.inner = null
    } else if (act === 'x') s.x = !s.x
    else if (act === 'next' || act === 'prev') s.i = (s.i + (act === 'next' ? 1 : 2)) % 3
    else if (act === 'cell') {
      s.i = Math.floor(j / 3)
      s.k = j % 3
    } else if (act === 'set') {
      s.x = false
      s.set = s.set.includes(j) ? s.set.filter((t) => t !== j) : [...s.set, j]
    } else if (act === 'inc' || act === 'dec') s.q += act === 'inc' ? 1 : -1
    else if (act === 'export')
      saveAs(
        asJSON(
          profileRows(d).map((t) => ({
            name: t.name,
            ...(s.k ? { [d.measure]: formatMeasure(d, t.v) } : { stage: d.stages[t.p] }),
          })),
        ),
        d.code + '.json',
      )
    else if (act === 'reset') runtime.inputs.controlStates[o.name] = runtime.inputs.createControlState()
  }
  return { renderComposition, applyCompositionAction, profileRows, formatMeasure, timeSlots, pairLabel }
}
