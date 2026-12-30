import type { Runtime } from '../runtime'
import type { Child, ControlState, Recipe, Composition } from '../model'
import { esc, icon, iconLabels } from './surface'

export function createInputs(runtime: Runtime) {
  const { drawAll, range, products, msg } = runtime.surface
  const controlStates: Record<string, ControlState> = {},
    createControlState = (): ControlState => ({ i: 0, k: 0, q: 1, x: false, set: [0], vals: {}, items: null })
  const choiceButton = (a: string, t: Child, on = false, ic = '', props = '') =>
    runtime.primitives.actionButton(a, t, ic, '', `aria-pressed="${on}" ${props}`)
  const frame = (body: string, cl = '') => `<div class="frame3 ${cl}">${body}</div>`
  const numberLabel = (a: Child, b: Child) => `<div class="big3">${a}<small> ${b}</small></div>`
  const segments = (vs: number[], sel = 0) =>
    `<div class="bands3">${drawAll(vs, (v, j) => `<i style="flex:${v};background:${runtime.primitives.accentColor(j)};opacity:${j === sel ? 1 : 0.56}"></i>`)}</div>`
  const sparkValues = (i: number, p = 0) =>
    range(16).map((j) => Math.floor(10 + Math.abs(Math.sin(j * 4.73 + 5 * i + 2 * p)) * 61 + j * 1.76))
  const inputField = (s: ControlState, key: string, val: Child, label: string, type = 'text', extra = '') =>
    `<input class="in3" data-val3="${key}" type="${type}" aria-label="${esc(label)}" value="${esc(String(s.vals[key] ?? val))}" ${extra}>`
  const illustration = (ic: string, j = 0) =>
    `<div class="art3" style="--pig:${runtime.primitives.accentColor(j)}"><i></i><i></i><i></i>${icon(ic)}</div>`
  function renderPreset(n: string, large: boolean, kind?: 'control' | 'composition' | 'graph'): string {
    const o = products[n] as Recipe,
      s = (controlStates[n] ??= createControlState()),
      [m, l, A] = o.recipe
    const mode = kind ?? (o.domain ? 'composition' : o.group === 'charts' ? 'graph' : 'control')
    let view: string
    switch (mode) {
      case 'composition':
        if (!o.domain) throw new Error('A composition requires a domain profile')
        view = runtime.compositions.renderComposition(o as Composition, s)
        break
      case 'graph':
        view = runtime.graphs.renderGraph(m, l, s.i)
        break
      case 'control':
        view = renderControl(m, l, A, s, n)
    }
    const baseWidget = `<div class="kit3 kind-${m}" data-kit3="${n}" data-large3="${+large}">${view}</div>`
    return o.screen ? runtime.inputActions.screenLayout(n, baseWidget, large) : baseWidget
  }
  function renderControl(m: string, l: string, A: string[], s: ControlState, n = ''): string {
    let { i, k, x, q, set } = s,
      items = s.items ?? A
    const a = A[0] || 'check',
      b = A[1] || '',
      value = A[i] || a,
      txt = (j: number) => A[j] || '',
      v = +(s.vals.r ?? a),
      r = (t: string, lab: Child, ic = '', solid = false, dis = false) =>
        runtime.primitives.actionButton(t, lab, ic, solid ? 'solid3' : '', dis ? 'disabled' : ''),
      d = (key = 'i', ico = '', arr = A, id = i, notes: string[] = []) => runtime.picker.pickerField(key, arr, id, ico, l, notes),
      match = (z: number) => i === z,
      opts = (f = (v: string, j: number) => choiceButton('i:' + j, v, match(j))) => runtime.primitives.inlineGroup(drawAll(A, f)),
      pair = (t: Child, side: Child) => runtime.recordViews.splitRow(runtime.primitives.mutedText(t), side),
      multi = () => opts((t, j) => choiceButton('set:' + j, t, set.includes(j), set.includes(j) ? 'check' : '')),
      caption = () => runtime.primitives.headerRow(l, runtime.primitives.statusPill(value, i)),
      e = (key: string, val: Child, type = 'text', attr = '') => inputField(s, key, val, l, type, attr),
      reg = (val: string | number = 40, key = 'r', min = 0, max = 100) => e(key, val, 'range', `min="${min}" max="${max}"`),
      bar = () => runtime.primitives.meter(v),
      series = sparkValues(i, q),
      undo = () => runtime.primitives.iconAction('reset', 'refresh', msg("Reset")),
      choose = (t: string, j: number) =>
        runtime.primitives.actionButton(
          'i:' + j,
          runtime.primitives.marker(t, j) + '<span>' + t + '</span>' + (i === j ? icon('check') : ''),
          '',
          'option3',
          'aria-pressed="' + (i === j) + '"',
        )
    switch (m) {
      case 'select':
      case 'search':
      case 'person':
      case 'menu': {
        let desc =
          m === 'person'
            ? [msg("Design | Online"), msg("Product | Until 18:00"), msg("Sales | Online"), msg("Development")]
            : n === 'Select'
              ? [msg("Common space"), msg("Invitation only"), msg("Personal area")]
              : n === 'Combobox'
                ? [msg("Design"), msg("Sales"), msg("Development"), msg("Product")]
                : []
        let ic =
          m === 'person'
            ? 'user'
            : m === 'search'
              ? 'search'
              : m === 'menu'
                ? 'menu'
                : n === 'NetworkChooser'
                  ? 'wifi'
                  : n === 'TimezonePicker'
                    ? 'clock'
                    : 'layers'
        return runtime.primitives.stack(
          pair(l, runtime.primitives.mutedText(`0${i + 1} / 0${A.length}`)),
          d('i', ic, A, i, desc),
          m === 'person'
            ? runtime.primitives.stack(
                runtime.recordViews.splitRow(
                  runtime.primitives.mutedText(`${msg("Loading")} | ` + [62, 88, 22, 47][i] + ' %'),
                  runtime.primitives.statusPill(i === 1 ? msg("At the meeting") : msg("Contact me"), i === 1 ? 3 : 1),
                ),
                runtime.primitives.meter([62, 88, 22, 47][i], 100, i === 1 ? 3 : 1),
              )
            : m === 'search'
              ? runtime.primitives.mutedText(msg("Enter part of the name in the list"))
              : m === 'menu'
                ? runtime.primitives.inlineGroup(runtime.primitives.marker(value, i), value, r('x', x ? msg("Done") : msg("Select"), x ? 'check' : 'right', !x))
                : '',
        )
      }
      case 'text':
      case 'toggle':
      case 'fab':
      case 'tile':
      case 'a11y':
        return runtime.primitives.inlineGroup(
          runtime.primitives.actionButton(
            'x',
            m === 'fab' || m === 'a11y' ? '' : x ? msg("Done") : l,
            x ? 'check' : m === 'text' ? '' : a,
            m === 'fab' ? 'solid3 fab3' : m === 'text' ? 'bare3' : m === 'tile' ? 'patch3' : '',
            `title="${l}" aria-label="${l}" aria-pressed="${x}"`,
          ),
          m === 'a11y'
            ? runtime.primitives.mutedText(x ? msg("Action completed") : 'aria-label | ' + l)
            : m === 'fab'
              ? runtime.primitives.mutedText(x ? msg("Created") : l)
              : '',
        )
      case 'busy':
      case 'retry':
        return runtime.primitives.stack(
          runtime.primitives.inlineGroup(
            r(
              'busy',
              x ? msg("Hold on") : k ? msg("Done") : m === 'retry' ? msg("Retry") : l,
              k ? 'check' : a,
              true,
              x,
            ),
            x ? '<i class="uSpin"></i>' : runtime.primitives.mutedText(k ? msg("Updated data") : m === 'retry' ? l : ''),
          ),
          x ? '<div class="shimmer3"></div>' : '',
        )
      case 'copy':
        return frame(
          runtime.recordViews.splitRow('<code>' + l + '</code>', r('copy', x ? msg("Done") : msg("Copy"), x ? 'check' : 'copy')),
        )
      case 'confirm':
        return k
          ? runtime.recordViews.splitRow(runtime.primitives.statusPill(msg("Confirmed"), 1), undo())
          : !x
            ? runtime.primitives.inlineGroup(r('x', l, a))
            : frame(
                runtime.primitives.stack(
                  runtime.primitives.headerRow(l + '?', runtime.primitives.marker('', 3, 'warning')),
                  runtime.primitives.inlineGroup(r('x', msg("Cancel")), r('k:1', msg("Confirm"), 'check', true)),
                ),
              )
      case 'qty':
        return runtime.recordViews.splitRow(
          runtime.primitives.inlineGroup(runtime.primitives.marker('', i, a), '<b>' + l + '</b>'),
          runtime.primitives.inlineGroup(
            runtime.primitives.iconAction('dec', 'minus', msg("Decrease"), q === 0),
            '<b>' + q + '</b>',
            runtime.primitives.iconAction('inc', 'plus', msg("Increase"), q >= 99),
          ),
        )
      case 'tool':
      case 'rail':
      case 'tiles':
      case 'dock':
        return runtime.primitives.inlineGroup(
          `<div class="tool3 ${m}3">${drawAll(A, (ic, j) => choiceButton('i:' + j, '', match(j), ic, `aria-label="${iconLabels[ic].name}" title="${iconLabels[ic].name}"`))}</div>`,
          runtime.primitives.stack(runtime.primitives.mutedText(l), '<b>' + iconLabels[value].name + '</b>'),
        )
      case 'seg':
      case 'views':
      case 'overflow':
      case 'nav':
      case 'trail':
        return runtime.primitives.stack(
          m === 'overflow'
            ? runtime.recordViews.splitRow(runtime.recordViews.tabList('i', A.slice(0, 2), i), d('i', 'more'))
            : m === 'seg'
              ? runtime.recordViews.tabList('i', A, i)
              : m === 'nav'
                ? opts()
                : runtime.recordViews.tabList('i', A, i),
          frame(
            runtime.recordViews.splitRow(
              runtime.primitives.stack(runtime.primitives.mutedText(l), '<b>' + value + '</b>'),
              m === 'views'
                ? `<div class="view3 v${i}">${drawAll(range(6), (j) => '<i style="background:' + runtime.primitives.accentColor((j % 2) + i) + '"></i>')}</div>`
                : runtime.primitives.miniChart(series, i, i % 2 ? 'line' : 'bar'),
            ),
          ),
        )
      case 'multi':
        return runtime.primitives.stack(pair(l, runtime.primitives.statusPill(`${msg("Selected")} ` + set.length)), multi())
      case 'tokens':
      case 'tags':
        return runtime.primitives.stack(
          pair(l, undo()),
          runtime.primitives.inlineGroup(drawAll(items, (t, j) => runtime.primitives.actionButton('drop:' + j, esc(t), 'close', 'chipx3'))),
          runtime.recordViews.splitRow(
            e('tag', '', 'text', `placeholder="${msg("Add")}" maxlength="32"`),
            runtime.primitives.iconAction('add', 'plus', msg("Add")),
          ),
        )
      case 'team':
        return runtime.primitives.stack(
          pair(l, runtime.primitives.statusPill(A.length + ` ${msg("people")}.`, 1)),
          runtime.recordViews.splitRow(
            `<div class="team3">${drawAll(A, (t, j) => choiceButton('i:' + j, runtime.primitives.marker(t, j), i === j, '', 'title="' + t + '" aria-label="' + t + '"'))}</div>`,
            '<b>' + value + '</b>',
          ),
        )
      case 'presence':
        return runtime.recordViews.splitRow(runtime.primitives.inlineGroup(runtime.primitives.marker(l, 1), runtime.primitives.stack('<b>' + l + '</b>', runtime.primitives.statusPill(value, [1, 4, 3][i]))), d('i'))
      case 'badge':
      case 'dot':
        return runtime.primitives.inlineGroup(
          runtime.primitives.actionButton('x', l + (x ? '' : m === 'badge' ? '<b>12</b>' : '<b class="light3"></b>'), a, 'noti3'),
          x ? runtime.primitives.mutedText(msg("Read it")) : '',
        )
      case 'key':
        return runtime.recordViews.splitRow(
          l,
          runtime.primitives.actionButton(
            'capture',
            x
              ? msg("Press the keys")
              : (s.keys || A)
                  .map((t) => '<kbd>' + esc(t) + '</kbd>')
                  .join(n === 'KbdSequence' ? ' → ' : ' + '),
            '',
            'bare3',
          ),
        )
      case 'colors':
      case 'ramp': {
        let colors = range(6).map((j) =>
          m === 'ramp' ? ['#e1e6ff', '#b3c1ff', '#92a1fa', '#6273e1', '#4353bf', '#25327c'][j] : runtime.primitives.accentColor(j),
        )
        return runtime.primitives.stack(
          pair(l, '<code>' + colors[i] + '</code>'),
          `<div class="swatches3">${drawAll(colors, (hex, j) => runtime.primitives.actionButton('i:' + j, match(j) ? icon('check') : '', '', '', `aria-label="${hex}" style="background:${hex}"${i === j ? ' aria-pressed="true"' : ''}`))}</div>`,
        )
      }
      case 'glyph':
        return runtime.primitives.inlineGroup(
          `<div class="glyph3">${runtime.primitives.marker('', i, a) + runtime.primitives.marker('', x ? 2 : 1, x ? 'check' : b)}</div>`,
          r('x', l),
        )
      case 'aspect':
      case 'cover':
        return runtime.primitives.stack(
          `<div class="cover3" style="aspect-ratio:${m === 'cover' ? '2/1' : value.replace('∶', '/')}">${illustration(m === 'cover' ? a : 'image', i + +x)}<b>${l}</b></div>`,
          m === 'cover'
            ? runtime.recordViews.splitRow(runtime.primitives.mutedText(msg("Collection | 0") + (1 + +x)), r('x', x ? msg("Get back") : msg("Next"), x ? 'left' : 'right'))
            : runtime.recordViews.tabList('i', A, i),
        )
      case 'quote':
        return frame(
          runtime.primitives.stack(
            `<span class="quote3 ${x ? '' : 'short3'}">${l}</span>`,
            runtime.primitives.inlineGroup(runtime.primitives.actionButton('x', x ? msg("Fold") : msg("Read on"), 'chevron-down', 'bare3')),
          ),
        )
      case 'divider':
        return `<div class="div3">${runtime.primitives.mutedText(l)}</div>`
      case 'focus':
        return runtime.primitives.actionButton('x', x ? msg("Focus is here") : l, 'enter', 'focus3')
      case 'layers':
        return runtime.primitives.stack(
          runtime.recordViews.tabList('i', A, i),
          `<div class="plate3" style="box-shadow:0 ${i * 4}px ${i * 9}px #0e214a36">${l} | ${value}</div>`,
        )
      case 'unit':
        return runtime.primitives.stack(
          runtime.primitives.mutedText(l),
          `<label class="unit3">${icon(n === 'CurrencyInput' ? 'wallet' : 'scale')}${e('r', a, 'number', 'min="0" max="9999999" step="1"')}<b>${b}</b></label>`,
        )
      case 'range':
      case 'dial':
      case 'ring':
        return runtime.primitives.stack(
          runtime.recordViews.splitRow(
            runtime.primitives.stack(runtime.primitives.mutedText(l), numberLabel(v, b)),
            m === 'range' ? runtime.primitives.miniChart(sparkValues(v), 0, 'bar') : runtime.primitives.progressRing(v, runtime.primitives.accentColor(v < 40 ? 3 : 1), 74),
          ),
          m === 'range' ? bar() : '',
          reg(a, 'r', n === 'FontInspector' ? 10 : 0, n === 'FontInspector' ? 36 : 100),
          n === 'FontInspector'
            ? '<span style="font-size:' + v + `px">${msg("Aa Bbw")}</span>`
            : n === 'SavingsCalculator'
              ? runtime.primitives.mutedText(`${msg("Savings")} ` + v * 10 + ` ₽ ${msg("from")} 1 000 ₽`)
              : '',
        )
      case 'dual':
        return runtime.primitives.stack(
          pair(l, runtime.primitives.statusPill(Math.min(v, +(s.vals.j ?? b)) + ' / ' + Math.max(v, +(s.vals.j ?? b)))),
          runtime.primitives.miniChart(series, 2, 'bar'),
          reg(a),
          reg(b, 'j'),
        )
      case 'otp':
        return runtime.primitives.stack(
          runtime.primitives.mutedText(l),
          `<div class="otp3">${drawAll(range(6), (j) => e('o' + j, '', 'text', 'inputmode="numeric" maxlength="1" autocomplete="off" placeholder=" | "'))}</div>`,
        )
      case 'keypad':
        return runtime.primitives.stack(
          pair(l, '<b>' + '●'.repeat((s.pin || '').length).padEnd(4, '○') + '</b>'),
          `<div class="keypad3">${drawAll([1, 2, 3, 4, 5, 6, 7, 8, 9, '×', 0, '←'], (t) => r('digit:' + t, t))}</div>`,
        )
      case 'email':
      case 'url':
      case 'phone':
      case 'ip':
      case 'strength': {
        let z = {
          email: ['mail', 'email', 'mail@example.test'],
          url: ['link', 'url', 'https://example.test'],
          phone: ['phone', 'tel', '+7 900 000 00 00'],
          ip: ['network', 'text', '192.0.2.1'],
          strength: ['key', 'password', msg("Password")],
        }[m]
        return runtime.primitives.stack(
          runtime.primitives.mutedText(l),
          `<label class="unit3">${icon(z[0])}${e('text', '', z[1], 'placeholder="' + z[2] + '" required autocomplete="off"')}${runtime.primitives.iconAction('validate', 'right', msg("Apply"))}</label>`,
          m === 'strength'
            ? runtime.primitives.meter((s.vals.text || '').length, 12, 2)
            : k
              ? runtime.primitives.statusPill(k === 1 ? msg("Format adopted") : msg("Check the value"), k === 1 ? 1 : 4)
              : '',
        )
      }
      case 'picker':
      case 'choice':
        return runtime.primitives.stack(pair(l, runtime.primitives.statusPill(value, i)), m === 'choice' ? opts(choose) : opts())
      case 'calendar':
        return runtime.primitives.stack(
          runtime.primitives.headerRow(l, runtime.primitives.statusPill(i + 1 + ` ${msg("Dec")}`, 0)),
          `<div class="dates3">${runtime.inputActions.weekdays()}<i></i>${drawAll(range(31), (j) => choiceButton('i:' + j, j + 1, i === j))}</div>`,
        )
      case 'rate':
      case 'nps':
        return runtime.primitives.stack(
          pair(l, runtime.primitives.statusPill(m === 'rate' ? i + 1 : i, i < 2 ? 3 : 1)),
          runtime.primitives.inlineGroup(
            drawAll(range(m === 'rate' ? 5 : 11), (j) =>
              runtime.primitives.actionButton(
                'i:' + j,
                m === 'rate' ? '' : j,
                m === 'rate' ? 'star' : '',
                'sq3 vote3',
                `aria-pressed="${m === 'rate' ? j <= i : j === i}" aria-label="${m === 'rate' ? j + 1 : j}"`,
              ),
            ),
          ),
        )
      case 'tri':
        return runtime.primitives.stack(
          runtime.recordViews.splitRow(
            runtime.primitives.inlineGroup(
              runtime.primitives.actionButton(
                'selectAll',
                set.length === A.length ? icon('check') : set.length ? icon('minus') : '',
                '',
                'ck3',
                `role="checkbox" aria-label="${msg("Choose all")}" aria-checked="` +
                  (set.length === A.length ? 'true' : set.length ? 'mixed' : 'false') +
                  '"',
              ),
              '<b>' + l + '</b>',
            ),
            runtime.primitives.mutedText(set.length + ' / ' + A.length),
          ),
          opts((v, j) => choiceButton('set:' + j, v, set.includes(j), set.includes(j) ? 'check' : '')),
        )
      case 'hierarchy':
        return runtime.primitives.stack(
          pair(l, d('i', 'branch')),
          runtime.primitives.actionButton('x', a, x ? 'chevron-right' : 'chevron-down', 'root3'),
          x
            ? ''
            : `<div class="twig3">${opts((t, j) => (j ? choiceButton('i:' + j, t, match(j), 'folder') : ''))}</div>`,
        )
      case 'mention':
      case 'address':
        return runtime.primitives.stack(
          runtime.primitives.mutedText(l),
          d('i', m === 'mention' ? 'user' : 'pin-map'),
          `<label class="unit3"><b>${m === 'mention' ? '@' + value : msg("Street")}</b>${e('text', '', 'text', 'placeholder="' + (m === 'mention' ? msg("Communication") : msg("Title:")) + '"')}</label>`,
        )
      case 'upload':
        return `<label class="drop3">${icon('upload')}${esc(s.file || l)}<input type="file" data-val3="file"></label>`
      case 'draw':
        return runtime.primitives.stack(
          pair(l, undo()),
          `<svg class="draw3" viewBox="0 0 300 90" aria-label="${msg("Draw a line")}">${runtime.graphics.svgPath(s.ink || 'M0 0', 'var(--hiText)', 2)}</svg>`,
        )
      case 'format':
      case 'markdown':
        return runtime.primitives.stack(
          m === 'format'
            ? opts((t, j) =>
                choiceButton('set:' + j, ['B', 'I', 'U'][j], set.includes(j), '', 'title="' + t + '"'),
              )
            : runtime.primitives.mutedText('Markdown'),
          e('text', l),
          frame(
            `<div style="font-weight:${m === 'format' && set.includes(0) ? 700 : 400};font-style:${set.includes(1) ? 'italic' : 'normal'};text-decoration:${set.includes(2) ? 'underline' : 'none'}">${esc(s.vals.text ?? l).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</div>`,
          ),
        )
      case 'repeat':
        return runtime.primitives.stack(
          runtime.primitives.headerRow(l, runtime.primitives.iconAction('inc', 'plus', msg("Add a line"), q >= 6)),
          drawAll(range(q), (j) => runtime.recordViews.splitRow(runtime.primitives.mutedText('0' + (j + 1)), e('row' + j, ''))),
          q ? runtime.primitives.inlineGroup(r('dec', msg("Remove the last one"), 'minus')) : '',
        )
      case 'wizard':
      case 'steps':
      case 'path':
      case 'history':
        return runtime.primitives.stack(
          pair(l, runtime.primitives.mutedText(i + 1 + ' / ' + A.length)),
          `<div class="steps3">${drawAll(A, (v, j) => runtime.primitives.actionButton('i:' + j, '<i>' + (j < i ? icon('check') : j + 1) + '</i><span>' + v + '</span>', '', '', 'aria-pressed="' + (i >= j) + '"'))}</div>`,
          m === 'wizard' ? e('wizard' + i, '', 'text', 'placeholder="' + value + '"') : '',
          runtime.recordViews.splitRow(
            runtime.primitives.iconAction('i:' + (i - 1), 'left', msg("Get back"), !i),
            r(
              'i:' + ((i + 1) % A.length),
              i === A.length - 1 ? msg("First") : msg("Next"),
              i === A.length - 1 ? 'refresh' : 'right',
              true,
            ),
          ),
        )
      case 'crumb':
        return runtime.primitives.stack(
          runtime.primitives.mutedText(l),
          runtime.primitives.inlineGroup(drawAll(A, (t, j) => choiceButton('i:' + j, t, j === i, j ? 'chevron-right' : 'folder'))),
          runtime.recordViews.splitRow(runtime.primitives.marker('', i, 'folder'), value),
        )
      case 'pager':
        return runtime.recordViews.splitRow(
          l,
          runtime.primitives.inlineGroup(
            runtime.primitives.iconAction('dec', 'left', msg("Get back"), q < 2),
            d(
              'q',
              '',
              range(8).map((j) => String(j + 1)),
              q - 1,
            ),
            runtime.primitives.mutedText(msg("from 8")),
            runtime.primitives.iconAction('inc', 'right', msg("Next"), q >= 8),
          ),
        )
      case 'feed':
        return runtime.primitives.stack(
          runtime.primitives.headerRow(l, runtime.primitives.mutedText(Math.min(q + 1, A.length) + ' / ' + A.length)),
          drawAll(A.slice(0, q + 1), (t, j) => runtime.recordViews.splitRow(runtime.primitives.inlineGroup(runtime.primitives.marker(t, j), t), runtime.primitives.mutedText('1' + j + ':20'))),
          r(
            q + 1 >= A.length ? 'reset' : 'inc',
            q + 1 >= A.length ? msg("Fold") : msg("Show me more"),
            q + 1 >= A.length ? 'up' : 'down',
          ),
        )
      case 'undo':
      case 'banner':
      case 'denied':
      case 'stepHint':
        return x
          ? runtime.recordViews.splitRow(runtime.primitives.statusPill(m === 'undo' ? msg("Cancelled") : m === 'denied' ? msg("Request accepted") : msg("Closed"), 1), undo())
          : frame(
              runtime.recordViews.splitRow(
                runtime.primitives.inlineGroup(runtime.primitives.marker('', m === 'denied' || a === 'warning' ? 3 : 1, a), '<b>' + l + '</b>'),
                r(
                  'x',
                  m === 'undo' ? msg("Cancel") : m === 'denied' ? msg("Request access") : msg("I understand"),
                  m === 'undo' ? 'undo' : 'check',
                ),
              ),
            )
      case 'errors':
      case 'loading':
        return runtime.primitives.stack(
          pair(l, r('x', x ? msg("Again") : m === 'errors' ? msg("Fix") : msg("Download"))),
          x
            ? frame(runtime.primitives.inlineGroup(runtime.primitives.marker('', 1, 'check'), l, runtime.primitives.statusPill(msg("Done"), 1)))
            : m === 'errors'
              ? drawAll(A, (t) => runtime.primitives.inlineGroup(runtime.primitives.marker('', 4, 'error'), t))
              : drawAll(
                  range(n === 'SkeletonCard' ? 2 : 4),
                  (j) => '<div class="shimmer3" style="width:' + (100 - j * 13) + '%"></div>',
                ),
        )
      case 'reorder':
        return runtime.primitives.stack(
          pair(l, undo()),
          drawAll(items, (t, j) =>
            runtime.recordViews.splitRow(
              runtime.primitives.inlineGroup(runtime.primitives.marker('', j, 'grip'), t),
              runtime.primitives.inlineGroup(
                runtime.primitives.iconAction('up:' + j, 'up', msg("Up"), !j),
                runtime.primitives.iconAction('down:' + j, 'down', msg("Down"), j === items.length - 1),
              ),
            ),
          ),
        )
      case 'queue':
      case 'tasks':
        return runtime.primitives.stack(
          pair(l, runtime.primitives.mutedText(msg("Press the line"))),
          drawAll(A, (t, j) => {
            let pct = set.includes(j) ? 100 : [28, 64, 42][j % 3]
            return runtime.primitives.actionButton(
              'set:' + j,
              runtime.primitives.inlineGroup(runtime.primitives.marker('', j, pct === 100 ? 'check' : m === 'tasks' ? 'activity' : 'file-add'), t) +
                runtime.primitives.stack(runtime.primitives.mutedText(pct + '%'), runtime.primitives.meter(pct, 100, j)),
              '',
              'task3',
            )
          }),
        )
      case 'scan':
      case 'compare':
      case 'stacks':
      case 'diff':
      case 'sheet': {
        if (m === 'scan')
          return runtime.primitives.stack(
            pair(l, runtime.recordViews.tabList('i', [msg("1 h"), msg("24 h"), msg("7 d")], i)),
            runtime.recordViews.splitRow(numberLabel(Math.round(v * (1 + 0.1 * i)), b), runtime.primitives.miniChart(series, i)),
          )
        if (m === 'stacks')
          return runtime.primitives.stack(
            caption(),
            segments([48, 31, 21], i),
            opts((t, j) => choiceButton('i:' + j, t + ' | ' + [48, 31, 21][j] + '%', match(j))),
          )
        if (m === 'diff')
          return runtime.primitives.stack(
            pair(l, runtime.primitives.mutedText(msg("Comparison"))),
            opts((t, j) => choiceButton('i:' + j, t, i === j, j ? 'plus' : 'minus')),
            runtime.recordViews.splitRow(msg("Version"), runtime.primitives.statusPill(value, 1)),
          )
        if (m === 'sheet')
          return runtime.primitives.stack(
            pair(l, d('i', 'bar-chart')),
            runtime.recordViews.splitRow(numberLabel(series.at(-1), msg("from 100")), runtime.primitives.miniChart(series, i)),
            runtime.primitives.meter(series.at(-1)!, 100, i),
          )
        return runtime.primitives.stack(
          pair(l, runtime.recordViews.tabList('i', [msg("7 d"), msg("30 d")], i)),
          drawAll(A, (t, j) =>
            runtime.recordViews.splitRow(
              runtime.primitives.inlineGroup(runtime.primitives.marker('', j, 'trend-up'), t),
              runtime.primitives.miniChart(sparkValues(i, j), j, j ? 'bar' : 'line'),
              '<b>' + sparkValues(i, j).at(-1) + '</b>',
            ),
          ),
        )
      }
      case 'matrix':
        return runtime.primitives.stack(
          pair(l, runtime.primitives.statusPill('№ ' + (i + 1), i % 7 === 5 ? 3 : 1)),
          `<div class="mat3">${drawAll(range(18), (j) => runtime.primitives.actionButton('i:' + j, String(j + 1).padStart(2, '0'), a, '', `aria-pressed="${i === j}" style="--pig:${runtime.primitives.accentColor(j % 7 === 5 ? 3 : j % 5 === 1 ? 2 : 1)}"`))}</div>`,
        )
      case 'rack':
        return runtime.primitives.stack(
          pair(l, runtime.primitives.statusPill('U' + (i + 1), i)),
          `<div class="rack3">${drawAll(A, (ic, j) => runtime.primitives.actionButton('i:' + j, 'U0' + (j + 1) + '<span></span>' + icon('check'), ic, '', 'aria-pressed="' + (i === j) + '"'))}</div>`,
        )
      case 'gallery':
        return runtime.primitives.stack(
          pair(l, runtime.primitives.mutedText(iconLabels[value].name)),
          `<div class="pr3">${drawAll(A, (ic, j) => choiceButton('i:' + j, illustration(ic, j), match(j), '', 'aria-label="' + iconLabels[ic].name + '"'))}</div>`,
        )
      case 'net':
      case 'map':
        return runtime.primitives.stack(
          pair(l, m === 'map' ? d('i', 'pin-map') : runtime.primitives.statusPill(msg("Node 0") + (i + 1), i)),
          `<div class="map3 ${m}3d">${runtime.graphics.svgGraph(
            m === 'map'
              ? runtime.graphics.svgPath('M0 115 Q84 48 204 72T330 14 M110 -10L189 164M-10 26L300 130', 'var(--line)', 9)
              : drawAll(range(5), (j) =>
                  runtime.graphics.svgPath(
                    'M160 66L' +
                      [
                        [28, 32],
                        [86, 109],
                        [246, 112],
                        [285, 34],
                        [154, 17],
                      ][j],
                    i === j ? 'var(--hi)' : 'var(--line)',
                    2,
                  ),
                ),
            msg("Scheme"),
          )}${drawAll(
            m === 'map'
              ? [
                  [55, 62],
                  [139, 36],
                  [245, 88],
                ]
              : [
                  [28, 32],
                  [86, 109],
                  [246, 112],
                  [285, 34],
                  [154, 17],
                  [160, 66],
                ],
            ([x, y], j) =>
              choiceButton(
                'i:' + j,
                '',
                i === j,
                m === 'map' ? 'pin-map' : a,
                `aria-label="${m === 'map' ? A[j] : `${msg("Node")} ` + (j + 1)}" style="left:${x / 3.2}%;top:${y / 1.28}%"`,
              ),
          )}</div>`,
        )
      case 'shape':
      case 'stroke':
      case 'border':
      case 'opacity':
      case 'sample':
      case 'gradient':
      case 'scale':
      case 'ruler': {
        const style = {
          shape: 'border-radius:' + value + 'px',
          stroke: 'border-width:' + value + 'px',
          border: 'border-style:' + value,
          opacity: 'opacity:' + v / 100,
          sample: 'font-weight:' + value,
          gradient:
            'background:linear-gradient(120deg,' +
            runtime.primitives.accentColor([0, 5, 4][i]) +
            ',' +
            runtime.primitives.accentColor([2, 1, 3][i]) +
            ');color:white',
          scale: 'height:' + value + 'px',
          ruler: 'gap:' + value + 'px',
        }[m]
        return runtime.primitives.stack(
          `<div class="geometry3" style="${style}">${m === 'ruler' ? '<i></i><i></i>' : l}</div>`,
          m === 'opacity' ? reg(v) : opts(),
        )
      }
      case 'delta':
        return runtime.primitives.stack(
          pair(l, runtime.recordViews.tabList('i', [msg("1 d"), msg("7 d"), msg("30 d")], i)),
          runtime.recordViews.splitRow(numberLabel(124 + +value, msg("pcs.")), runtime.primitives.miniChart(series, i), runtime.primitives.statusPill('+' + value + '%', 1)),
        )
      case 'note':
        return runtime.primitives.stack(
          runtime.recordViews.splitRow(l, runtime.primitives.iconAction('x', 'help', msg("Hint"))),
          x ? frame(a) : '',
          e('val', '', 'text', 'inputmode="numeric"'),
        )
      case 'clear':
      case 'prefix':
      case 'validate':
        return runtime.primitives.stack(
          pair(l, m === 'validate' ? runtime.primitives.mutedText((s.vals.val || '').length + ' / 24') : ''),
          `<label class="unit3">${m === 'prefix' ? a : icon('search')}${e('val', m === 'prefix' ? b : m === 'clear' ? a : '', 'text', 'maxlength="24"')}${runtime.primitives.iconAction('clear', 'close', msg("Clean up"))}</label>`,
        )
      case 'option':
      case 'options':
        return runtime.primitives.stack(pair(l, runtime.primitives.statusPill(value, i)), drawAll(A, choose))
      case 'multicombo':
        return runtime.primitives.stack(
          pair(l, runtime.primitives.mutedText(set.length + ` ${msg("from")} ` + A.length)),
          d(
            'multiple',
            'search',
            A,
            i,
            A.map((t, j) => (set.includes(j) ? msg("Remove the option") : msg("Add to the choice"))),
          ),
          runtime.primitives.inlineGroup(drawAll(set, (j) => runtime.primitives.actionButton('set:' + j, A[j], 'close'))),
        )
      case 'condition':
        return runtime.primitives.stack(
          pair(msg("Filter conditions"), runtime.primitives.mutedText('01')),
          runtime.picker.filterCondition(A, i, k, s.vals.amount ?? [150000, 50, 12][i], 0, true),
        )

      default:
        throw Error(n + ' | ' + m)
    }
  }
  return { renderPreset, controlStates, createControlState, numberLabel, sparkValues, choiceButton, inputField, frame, segments, renderControl }
}
