import { appearanceCSS } from './appearance'
import metadata from './catalog.json'
import catalog from '../assets/tokens/catalog.json'
import shared from '../assets/tokens/shared.json'
import glyphs from '../assets/icons/catalog.json'
const icons = import.meta.glob('../assets/icons/*.svg', { eager: true, query: '?raw', import: 'default' })
const artwork = import.meta.glob('../assets/art/*/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
})
const tokens = import.meta.glob('../assets/tokens/*/*.json', { eager: true, import: 'default' })
const { styles, themes } = catalog
const pick = (style, theme) => ({
  tokens: tokens['../assets/tokens/' + style + '/' + theme + '.json'],
  art: artwork['../assets/art/' + style + '/' + theme + '.svg'],
})
const icon = (name) =>
  '<span class="ico" aria-hidden="true">' + (icons['../assets/icons/' + name + '.svg'] ?? '') + '</span>'
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char],
  )
const each = (obj, fn) =>
  Object.entries(obj)
    .map(([k, v], i) => fn(k, v, i))
    .join('')
const safeState = (value) => {
  if (typeof value === 'string') return esc(value)
  if (Array.isArray(value)) return value.map(safeState)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, safeState(item)]))
  }
  return value
}
const safeProfile = (profile) => ({
  ...profile,
  code: esc(profile.code),
  name: esc(profile.name),
  measure: esc(profile.measure),
  unit: esc(profile.unit),
  verb: esc(profile.verb),
  names: profile.names.map(esc),
  stages: profile.stages.map(esc),
})

export function mountPattern(root, definition, props, events, appearance) {
  const name = definition.name
  const { groups } = metadata
  const products = Object.create(metadata.products)
  const descriptor = { ...products[name], ...definition }
  if (definition.preset) {
    const [, label, options] = descriptor.recipe ?? []
    descriptor.recipe = [
      definition.preset,
      esc(props.label ?? label ?? definition.title),
      (props.options ?? options ?? []).map(esc),
    ]
  }
  if (props.profile) {
    if (props.profile.names.length !== 3 || props.profile.stages.length !== 3) {
      throw new Error('A profile requires three names and three stages')
    }
    const profile = safeProfile(props.profile)
    if (descriptor.group === 'scenarios') descriptor.story = profile
    else descriptor.domain = profile
  }
  products[name] = descriptor
  const allNames = Object.keys(metadata.products)
  const S = appearance.style,
    T = appearance.theme
  let density = appearance.density
  const base = pick(S, T),
    c = base.tokens.color,
    t = base.tokens,
    brand = styles[S]
  const scope = root.ownerDocument.createElement('div')
  scope.className = 'kit'
  Object.assign(scope.dataset, appearance)
  const style = root.ownerDocument.createElement('style')
  style.textContent = appearanceCSS
  scope.innerHTML =
    '<div class="content"></div><dialog id="uiDialog" aria-labelledby="modalHeading"></dialog><div id="toast" role="status" aria-live="polite"></div>'
  root.replaceChildren(style, scope)
  const q = (selector) => scope.querySelector(selector)
  const content = q('.content')
  const popup = q('#uiDialog')
  const specName = () => name
  const linkTo = (target) => '#' + target
  const drawer = { open: false }
  const controller = new AbortController()
  const listen = (target, type, listener, capture = false) =>
    target.addEventListener(type, listener, { capture, signal: controller.signal })
  const timers = new Set()
  const setTimeout = (fn, delay) => {
    const timer = window.setTimeout(() => {
      timers.delete(timer)
      fn()
    }, delay)
    timers.add(timer)
    return timer
  }
  const notify = (text, ok = true) => {
    const toast = q('#toast')
    toast.innerHTML = (ok ? icon('check') : icon('info')) + esc(text)
    toast.classList.add('show')
    window.clearTimeout(toast.timer)
    toast.timer = setTimeout(() => toast.classList.remove('show'), 2100)
  }
  const saveAs = (content, name, type = 'application/json') =>
    events.current.onExport?.({ content, name, type })
  const clip = (text) =>
    navigator.clipboard
      ?.writeText(text)
      .then(() => notify('Скопировано'))
      .catch(() => notify('Не удалось скопировать', false))
  const emptySeries = Array(33).fill(0)
  const fixedRead = props.series?.read ?? emptySeries
  const fixedWrite = props.series?.write ?? emptySeries
  const lastPoint = fixedRead.length - 1
  const chartScale = props.series ? Math.max(1, ...fixedRead, ...fixedWrite) * 1.06 : 106
  if (
    props.series &&
    (lastPoint < 1 ||
      fixedWrite.length !== fixedRead.length ||
      !fixedRead.every(Number.isFinite) ||
      !fixedWrite.every(Number.isFinite))
  ) {
    throw new Error('Chart series must have equal lengths and at least two finite values')
  }
  let resetCounter = 0
  const showList = (key) => widget(key, true)
  const go = (style, theme) => events.current.onAction?.('appearance:' + style + '/' + theme + '/' + density)
  function ratio(a, b) {
    const calc = (z) =>
      [0.2126, 0.7152, 0.0722].reduce((r, w, i) => {
        let v = parseInt(z.slice(1 + i * 2, 3 + i * 2), 16) / 255
        return r + w * (v < 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
      }, 0)
    let vals = [calc(a), calc(b)].sort((x, y) => x - y)
    return (vals[1] + 0.05) / (vals[0] + 0.05)
  }
  function ink(h) {
    return ratio(h, '#FFFFFF') > ratio(h, '#000000') ? '#FFFFFF' : '#000000'
  }
  function table(cols, rows) {
    return `<div class="tableBox"><table><thead><tr>${cols.map((k) => '<th scope="col">' + k + '</th>').join('')}</tr></thead><tbody>${rows.map((a) => `<tr>${a.map((v) => '<td>' + v + '</td>').join('')}</tr>`).join('')}</tbody></table></div>`
  }
  const drawAll = (arr, cb) => arr.map(cb).join(''),
    range = (n) => Array.from({ length: n }, (_, i) => i)
  const searchMatch = (s, z) =>
    z
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .every((v) => s.toLowerCase().includes(v))
  const btn = (a, txt, i = '', kind = '', extra = '') =>
    `<button type="button" class="uBtn ${kind}" data-act="${a}" ${extra}>${i ? icon(i) : ''}${txt}</button>`
  const ib = (a, i, title, extra = '') =>
    btn(a, '', i, 'tiny ghost', `aria-label="${title}" title="${title}" ${extra}`)
  const chip = (txt, style = 'good', i = '') =>
    `<span class="uchip ${style}">${i ? icon(i) : '<i></i>'}${txt}</span>`
  const txt = (a, b) => `<div class="uLine"><span>${a}</span><b>${b}</b></div>`
  const pickOpt = (a, vals, def = vals[0], lbl = 'Выбор') =>
    `<label class="picker"><select aria-label="${lbl}" data-ctrl="${a}">${drawAll(vals, (v) => `<option ${def === v ? 'selected' : ''}>${v}</option>`)}</select>${icon('chevron-down')}</label>`
  const seg = (a, vals, def = 0) =>
    `<div class="uSeg" role="group" aria-label="${esc(vals.join(', '))}">${drawAll(vals, (v, i) => `<button data-act="${a}" data-index="${i}" aria-pressed="${i === def}">${v}</button>`)}</div>`
  const toggle = (label, checked = true, role = 'switch', attr = '') =>
    `<label class="uToggle ${role}">${role === 'switch' ? `<span>${label}</span>` : ''}<input type="${role === 'radio' ? 'radio' : 'checkbox'}" ${checked ? 'checked' : ''} ${attr} ${role === 'switch' ? 'role="switch"' : ''}>${role !== 'switch' ? `<span>${label}</span>` : ''}</label>`
  const bar = (v, col = 'var(--hi)') =>
    `<div class="uMeter"><i style="width:${v}%;background:${col}"></i></div>`
  const asJSON = (obj) => JSON.stringify(obj, null, 2)
  function live(n, large = false) {
    return `<div class="stage ${large ? 'large' : ''}" data-id="${n}" data-kind="${products[n].group}"><div class="scene">${widget(n, large)}</div></div>`
  }
  function openDialog(head, content, slide = false) {
    if (popup.open) popup.close()
    popup.className = slide ? 'uiSide' : 'uiModal'
    popup.innerHTML = `<div class="between"><h2 id="modalHeading">${head}</h2>${ib('dismiss', 'close', 'Закрыть')}</div><div class="popcontent">${content}</div><div id="popstatus" role="status"></div>`
    popup.showModal()
    popup.querySelector('input:not([type="hidden"])')?.focus()
  }
  function command(term = '') {
    openDialog(
      'Поиск по UI Kit',
      `<input type="search" class="control" id="cmdText" placeholder="Компонент или иконка" aria-label="Поиск по UI Kit" value="${esc(term)}"><div id="cmdList"></div>`,
    )
    cmdResults(term)
  }
  function cmdResults(s) {
    const items = allNames.filter((n) => searchMatch(n + ' ' + products[n].title, s)).slice(0, 9),
      igs = Object.keys(glyphs.items)
        .filter((n) => searchMatch(n + ' ' + glyphs.items[n].name, s))
        .slice(0, 6)
    q('#cmdList').innerHTML =
      drawAll(
        items,
        (n) =>
          `<a href="${linkTo('item-' + n)}" data-act="dismiss">${icon(groups[products[n].group].icon)}${n} <small>${products[n].title}</small></a>`,
      ) +
        drawAll(
          igs,
          (n) => `<button data-act="glyph" data-glyph="${n}">${icon(n)}${n} <small>Иконка</small></button>`,
        ) || '<span class="small">Ничего не найдено</span>'
  }
  const colors = ['var(--lineA)', 'var(--lineB)', 'var(--lineC)', 'var(--lineD)', 'var(--warnP)']
  const xy = (x, y) => x.toFixed(2) + ',' + y.toFixed(2)
  const svgGraph = (body, name, h = 128, w = 320, cls = '') =>
    `<svg role="img" aria-label="${name}" class="uGraph ${cls}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`
  const words = (s, x, y, anc = 'middle', fill = 'var(--muted)', size = 12) =>
    `<text x="${x}" y="${y}" font-family="IBM Plex Sans, sans-serif" font-size="${size}" text-anchor="${anc}" fill="${fill}">${s}</text>`
  const rect = (x, y, w, h, fill, r = 2, title = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}">${title ? '<title>' + title + '</title>' : ''}</rect>`
  const cir = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
  const pathD = (d, stroke, w = 1.5, fill = 'none', other = '') =>
    `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round" ${other}/>`
  const legend = (names, cols = colors) =>
    `<div class="uLegend">${drawAll(names, (txt, i) => `<span><i style="background:${cols[i]}"></i>${txt}</span>`)}</div>`
  const baseGrid = (h = 103) =>
    drawAll(range(4), (i) =>
      pathD('M4 ' + (5 + ((h - 5) * i) / 3) + 'H316', 'var(--line)', 0.9, 'none', 'stroke-dasharray="3 4"'),
    )
  function trendSVG(n, opts = {}) {
    const {
      start = 0,
      end = lastPoint,
      minutes = 60,
      threshold = 72,
      series = 'both',
      short = false,
      accent = 'var(--lineA)',
    } = opts
    const hi = short ? 65 : 100,
      fy = (v) => hi - (v * (hi - 6)) / chartScale,
      fx = (i) => 8 + ((i - start) * 304) / (end - start)
    const gid = 'fill' + n + '-' + ++resetCounter
    const one = (dist) =>
      dist
        .slice(start, end + 1)
        .map((v, i) => (i ? 'L' : 'M') + xy(fx(start + i), fy(v)))
        .join(' ')
    const drawLine = (arr, cl, filled) => {
      const d = one(arr)
      return (
        (filled
          ? `<defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${cl}" stop-opacity=".24"/><stop offset="100%" stop-color="${cl}" stop-opacity=".012"/></linearGradient></defs>` +
            pathD(d + 'L312,' + hi + 'H8Z', 'none', 0, 'url(#' + gid + ')')
          : '') + pathD(d, cl, short ? 2.7 : 2.45)
      )
    }
    let out = short ? '' : baseGrid(hi)
    if (series !== 'b') out += drawLine(fixedRead, accent, true)
    if (series !== 'a')
      out += drawLine(fixedWrite, series === 'b' && opts.accent ? accent : colors[1], series === 'b')
    if (n === 'Thresholds')
      out +=
        pathD('M8 ' + fy(threshold) + 'H312', 'var(--badP)', 1.7, 'none', 'stroke-dasharray="5 4"') +
        words(threshold + 'k', 310, fy(threshold) - 4, 'end', 'var(--badP)')
    if (n === 'Annotations' && start <= 16 && end >= 16) {
      let x = fx(16)
      out +=
        pathD('M' + x + ' 8V100', 'var(--lineD)', 1.5, 'none', 'stroke-dasharray="4 3"') +
        cir(x, fy(fixedRead[16]), 4, colors[3]) +
        words('Снимок', Math.max(33, Math.min(x, 283)), 14, 'middle', colors[3])
    }
    if (!short)
      out += drawAll([start, (start + end) / 2, end], (v, i) => {
        let time = 840 - Math.round((minutes * (lastPoint - v)) / lastPoint)
        return words(
          String(Math.floor(time / 60)).padStart(2, '0') + ':' + String(time % 60).padStart(2, '0'),
          8 + 152 * i,
          121,
          ['start', 'middle', 'end'][i],
        )
      })
    out += `<rect class="brush" x="0" width="0" y="0" height="${hi}" fill="var(--lineA)" opacity=".18"/><g class="guide" visibility="hidden"><path d="M0 4V${hi}" stroke="var(--muted)" stroke-dasharray="3 3"/><circle class="rDot" r="4" fill="${accent}" stroke="var(--paper)"/><circle class="wDot" r="4" fill="${series === 'b' && opts.accent ? accent : colors[1]}" stroke="var(--paper)"/></g>`
    return svgGraph(out, n, short ? 72 : 128, 320, 'interactivePlot')
  }
  const trendOpts = (n, series, short = false) => ({
    start: 0,
    end: lastPoint,
    minutes: 60,
    threshold: 72,
    series,
    short,
  })
  function plot(n, opts) {
    return `<div class="plot" tabindex="0" role="group" aria-label="${n} · стрелки перемещают курсор, плюс увеличивает масштаб" data-plot="${n}" data-opt="${esc(JSON.stringify(opts))}">${trendSVG(n, opts)}<span class="probeRead" hidden></span></div>`
  }
  function lineWidget(n, large) {
    const unit = n === 'Area' ? 'МБ/с' : 'тыс. IOPS',
      dual = ['TimeSeries', 'Legend', 'Crosshair', 'TimeBrush', 'AnalyticsDashboard', 'TimeRange'].includes(n)
    const toggles = dual
      ? `<div class="uLegend">${['Чтение', 'Запись'].map((m, i) => `<button data-act="series" data-series="${i ? 'b' : 'a'}" aria-pressed="true"><i style="background:${colors[i]}"></i>${m}</button>`).join('')}</div>`
      : `<span class="fine">${unit}</span>`
    const title = `<div class="uLine">${toggles}${dual ? `<span class="fine">${unit}</span>` : ''}<button hidden class="uLink" data-act="unzoom">Сброс</button></div>`
    return `<div class="chartBox">${title}${plot(n, trendOpts(n, dual ? 'both' : 'a'))}${n === 'Thresholds' ? `<input aria-label="Порог" type="range" min="10" max="90" value="72" data-ctrl="threshold">` : ''}${large || n === 'TimeBrush' ? `<div class="plotNote">Выделите интервал для увеличения · двойной клик для сброса</div>` : ''}</div>`
  }
  function ring(donut) {
    const vals = donut ? [66, 18, 12] : [50, 32, 18],
      sum = donut ? 96 : 100
    let portion = 0
    let body = drawAll(vals, (v, i) => {
      let w = (100 * v) / sum,
        off = -portion
      portion += w
      return `<circle cx="62" cy="62" r="${donut ? 49 : 28}" fill="none" stroke="${colors[i]}" stroke-width="${donut ? 15 : 56}" pathLength="100" stroke-dasharray="${w - (donut ? 0.76 : 0.22)} 100" stroke-dashoffset="${off}" transform="rotate(-90 62 62)"/>`
    })
    if (donut) body += words('96', 62, 64, 'middle', 'var(--fg)', 26) + words('ТБ', 62, 83)
    const names = donut ? ['Данные', 'Резерв', 'Свободно'] : ['NVMe', 'SSD', 'HDD']
    return `<div class="ringBox">${svgGraph(body, names.map((name, i) => name + ' ' + vals[i]).join(', '), 124, 124)}<div class="rLegend">${drawAll(names, (k, i) => `<div><i style="background:${colors[i]}"></i><span>${k}</span><b>${vals[i]}${donut ? '' : '%'}</b></div>`)}</div></div>`
  }
  function gauge(v) {
    return svgGraph(
      pathD('M30 101a76 76 0 0 1 152 0', 'var(--line)', 15) +
        pathD(
          'M30 101a76 76 0 0 1 152 0',
          v >= 90 ? 'var(--badP)' : v >= 75 ? 'var(--warnP)' : colors[0],
          15,
          'none',
          `pathLength="100" stroke-dasharray="${v} 100"`,
        ) +
        words(v + ' %', 106, 95, 'middle', 'var(--fg)', 31) +
        words('0', 30, 125) +
        words('100', 182, 125),
      'Загрузка ' + v + ' %',
      132,
      212,
      'gaugePic',
    )
  }
  function charts(n, large) {
    const A = colors[0],
      B = colors[1],
      C = colors[2],
      D = colors[3],
      W = colors[4],
      R = 'var(--badP)',
      sc = 'var(--muted)'
    let g = '',
      cap = ''
    if (['TimeSeries', 'Area', 'Legend', 'Crosshair', 'TimeBrush', 'Annotations', 'Thresholds'].includes(n))
      return lineWidget(n, large)
    if (n === 'Pie' || n === 'Donut') return ring(n === 'Donut')
    if (n === 'Gauge')
      return `<div class="gaugeWrap"><div data-result>${gauge(72)}</div><input data-ctrl="gauge" type="range" value="72" aria-label="Загрузка в процентах"></div>`
    if (n === 'BarGauge')
      return (
        '<div class="uStack">' +
        drawAll([72, 55, 83], (v, i) => txt('Узел 0' + (i + 1), v + ' %') + bar(v, colors[i])) +
        '</div>'
      )
    if (n === 'Stat')
      return `<div class="statBox"><small>Производительность</small><strong>98 421 <small>IOPS</small></strong>${chip('+12,4 %', 'good', 'trend-up')}</div>`
    if (n === 'Sparkline')
      return `<div class="uStack">${txt('Задержка', '0,42 мс')}${trendSVG(n, { short: true, series: 'a' })}</div>`
    if (n === 'StackedBar' || n === 'GroupedBar' || n === 'Histogram') {
      const hist = n === 'Histogram',
        stack = n === 'StackedBar'
      g += baseGrid()
      if (hist) {
        g +=
          drawAll([4, 8, 13, 22, 44, 72, 93, 77, 65, 41, 33, 27, 12, 8, 4, 3], (v, i) =>
            rect(8 + 19 * i, 102 - v, 18.3, v, A, 1, v + ' наблюдений'),
          ) +
          words('0', 8, 122) +
          words('Задержка, мс', 160, 122) +
          words('8', 312, 122)
      } else {
        g += drawAll(range(8), (i) => {
          let a = fixedRead[Math.min(i * 3, lastPoint)] * 0.76,
            b = fixedWrite[Math.min(i * 3, lastPoint)] * 0.68,
            x = 12 + i * 38
          return (
            rect(x, 102 - a, stack ? 25 : 13, a, A) +
            rect(stack ? x : x + 15, stack ? 101 - a - b : 102 - b, stack ? 25 : 13, b, B) +
            words(i + 1, x + 13, 121)
          )
        })
        cap = legend(stack ? ['Чтение', 'Запись'] : ['Узел A', 'Узел B'])
      }
    } else if (n === 'Heatmap') {
      g +=
        drawAll(
          range(6),
          (i) =>
            words('D' + (i + 1), 2, 17 + i * 18, 'start') +
            drawAll(range(15), (j) => {
              let v = 6 + Math.round((((i * 19 + j * 8 + 23 * Math.sin(j / 2 + i)) % 80) + 80) % 80)
              return rect(
                26 + j * 19,
                5 + i * 18,
                16,
                15,
                `color-mix(in srgb,var(--lineA) ${v}%,var(--paper))`,
                2,
                `Диск ${i + 1} · ${v} %`,
              )
            }),
        ) +
        words('13:00', 26, 126, 'start') +
        words('14:00', 309, 126, 'end')
    } else if (['Scatter', 'Bubble'].includes(n)) {
      g =
        baseGrid() +
        drawAll(range(n === 'Scatter' ? 46 : 16), (i) => {
          let x = (i * 41) % 98,
            y = (i * 29 + 17) % 55
          return cir(
            14 + x * 2.9,
            93 - y - x * 0.29,
            n === 'Scatter' ? 3 : Math.sqrt(12 + ((i * 29) % 140)),
            colors[i % 3],
          )
        }) +
        words('Нагрузка, %', 160, 124)
    } else if (n === 'BoxPlot' || n === 'Candlestick') {
      g =
        baseGrid() +
        drawAll(range(n === 'BoxPlot' ? 4 : 15), (i) => {
          let b = n === 'BoxPlot',
            x = b ? 48 + 74 * i : 15 + 20.4 * i,
            y = 32 + 20 * Math.sin(i + 3),
            h = 16 + ((i * 7) % 29),
            col = b ? A : i % 3 === 0 ? R : B
          return (
            pathD(`M${x} ${y - 9}v${h + 20}`, col, 1.6) +
            rect(x - (b ? 19 : 6), y, b ? 38 : 12, h, col, 2) +
            (b
              ? pathD(`M${x - 19} ${y + h * 0.55}h38`, 'var(--paper)', 2) +
                pathD(`M${x - 9} ${y - 9}h18m-18 ${h + 20}h18`, col) +
                words('Пул ' + (i + 1), x, 123)
              : '')
          )
        })
      if (n === 'Candlestick') g += words('Время', 160, 123)
    } else if (n === 'Waterfall') {
      let running = 0
      g +=
        drawAll([45, 25, -12, 18, -6, 70], (v, i) => {
          if (i === 5) running = 0
          const top = 100 - Math.max(running + v, running)
          running += v
          return (
            rect(7 + i * 52, top, 38, Math.abs(v), i === 5 || !i ? A : v > 0 ? B : R) +
            words((i && i < 5 && v > 0 ? '+' : '') + v, 26 + 52 * i, top - 5) +
            (i < 5 ? pathD(`M${45 + i * 52} ${100 - running}h14`, sc, 1) : '')
          )
        }) + words('Ёмкость, ТБ', 160, 123)
    } else if (n === 'Treemap') {
      g = drawAll(
        [
          [0, 0, 158, 124, '50 ТБ'],
          [161, 0, 159, 61, '25 ТБ'],
          [161, 64, 94, 60, '15 ТБ'],
          [258, 64, 62, 60, '10 ТБ'],
        ],
        ([x, y, w, h, l], i) =>
          rect(x, y, w, h, colors[i], 4) +
          words(l, x + w / 2, y + h / 2 + 5, 'middle', i === 0 ? c['on-accent'] : '#10172A', 14),
      )
    } else if (n === 'Sankey') {
      g =
        pathD('M33 53C150 53 160 35 278 35', A, 40, 'none', 'stroke-opacity=".45"') +
        pathD('M33 83C150 83 180 100 278 100', B, 20, 'none', 'stroke-opacity=".64"') +
        rect(18, 33, 13, 60, A) +
        rect(280, 15, 13, 40, A) +
        rect(280, 90, 13, 20, B) +
        words('90', 24, 23) +
        words('60', 306, 40) +
        words('30', 306, 104)
    } else if (n === 'StateTimeline') {
      g =
        drawAll(
          ['A', 'B', 'C'],
          (l, i) =>
            words(l, 9, 24 + i * 34) +
            drawAll(range(14), (j) =>
              rect(
                23 + j * 21,
                8 + i * 34,
                19,
                22,
                i === 1 && j > 5 && j < 9 ? R : i === 0 && j === 3 ? W : B,
                3,
              ),
            ),
        ) +
        words('13:00', 25, 125, 'start') +
        words('14:00', 310, 125, 'end')
      cap = legend(['Штатно', 'Пауза', 'Отказ'], [B, W, R])
    } else throw Error('Нет графика ' + n)
    return `<div class="chartBox">${svgGraph(g, products[n].title)}${cap}</div>`
  }
  function repaintPlot(el, props = {}) {
    const opts = Object.assign(JSON.parse(el.dataset.opt), props)
    el.dataset.opt = JSON.stringify(opts)
    el.querySelector('svg').outerHTML = trendSVG(el.dataset.plot, opts)
    el.querySelector('.probeRead').hidden = true
  }
  function pointAt(el, x) {
    const { start, end } = JSON.parse(el.dataset.opt),
      b = el.querySelector('svg').getBoundingClientRect()
    return Math.round(
      start + Math.min(1, Math.max(0, (((x - b.left) / b.width) * 320 - 8) / 304)) * (end - start),
    )
  }
  function runProbe(el, point) {
    const d = el.closest('[data-id]')
    d.querySelectorAll('.plot').forEach((p) => {
      const o = JSON.parse(p.dataset.opt),
        pos = point ?? Math.round((o.start + o.end) / 2),
        x = 8 + (304 * (pos - o.start)) / (o.end - o.start)
      const h = o.short ? 65 : 100
      const guide = p.querySelector('.guide'),
        tip = p.querySelector('.probeRead')
      guide.setAttribute('visibility', 'visible')
      guide.setAttribute('transform', 'translate(' + x + ' 0)')
      p.dataset.cursor = pos
      const y = (a) => h - (a * (h - 6)) / chartScale
      for (let [cls, v, hide] of [
        ['.rDot', fixedRead[pos], o.series === 'b'],
        ['.wDot', fixedWrite[pos], o.series === 'a'],
      ]) {
        const dot = p.querySelector(cls)
        dot.style.display = hide ? 'none' : ''
        dot.setAttribute('cy', y(v))
      }
      const clock = 840 - Math.round(((o.minutes || 60) * (lastPoint - pos)) / lastPoint)
      tip.textContent =
        Math.floor(clock / 60) +
        ':' +
        String(clock % 60).padStart(2, '0') +
        ' · ' +
        (o.series === 'b'
          ? fixedWrite[pos]
          : o.series === 'a'
            ? fixedRead[pos]
            : fixedRead[pos] + ' / ' + fixedWrite[pos])
      tip.hidden = false
      tip.style.left = x > 160 ? '3%' : 'auto'
      tip.style.right = x > 160 ? 'auto' : '3%'
    })
  }
  let selecting = null
  function hideProbe(el) {
    el.closest('[data-id]')
      ?.querySelectorAll('.plot')
      .forEach((p) => {
        p.querySelector('.probeRead').hidden = true
        p.querySelector('.guide').setAttribute('visibility', 'hidden')
      })
  }
  function zoomStage(el, a, b) {
    if (a !== undefined && Math.abs(a - b) < 2) return
    let host = el.closest('[data-id]')
    host
      .querySelectorAll('.plot')
      .forEach((p) =>
        repaintPlot(p, { start: Math.min(a ?? 0, b ?? lastPoint), end: Math.max(a ?? 0, b ?? lastPoint) }),
      )
    const reset = host.querySelector('[data-act=unzoom]')
    if (reset) reset.hidden = a === undefined
  }
  listen(scope, 'pointerdown', (e) => {
    const p = e.target.closest('.plot')
    if (!p || e.button !== 0) return
    p.setPointerCapture(e.pointerId)
    selecting = { p, i: pointAt(p, e.clientX) }
    runProbe(p, selecting.i)
  })
  listen(scope, 'pointermove', (e) => {
    const p = e.target.closest('.plot')
    if (!p) return
    const i = pointAt(p, e.clientX)
    runProbe(p, i)
    if (selecting?.p === p) {
      let o = JSON.parse(p.dataset.opt),
        box = p.querySelector('.brush')
      box.setAttribute('x', 8 + ((Math.min(i, selecting.i) - o.start) * 304) / (o.end - o.start))
      box.setAttribute('width', (Math.abs(i - selecting.i) * 304) / (o.end - o.start))
    }
  })
  listen(scope, 'pointerout', (e) => {
    const p = e.target.closest('.plot')
    if (p && !p.contains(e.relatedTarget) && !selecting) hideProbe(p)
  })
  listen(scope, 'pointerup', (e) => {
    if (selecting) {
      const { p, i } = selecting
      selecting = null
      p.querySelector('.brush').setAttribute('width', 0)
      zoomStage(p, i, pointAt(p, e.clientX))
    }
  })
  listen(scope, 'pointercancel', () => {
    if (selecting) {
      selecting.p.querySelector('.brush').setAttribute('width', 0)
      selecting = null
    }
  })
  listen(scope, 'dblclick', (e) => {
    const p = e.target.closest('.plot')
    if (p) zoomStage(p)
  })

  function enclosure() {
    return `<div class="shelfView">${txt('JBOD-01', chip('24 слота', 'neutral'))}<div class="rackPlate"><div class="rackSlots">${drawAll(range(24), (i) => `<button data-act="slot" data-slot="${i + 1}" title="Слот ${i + 1}" aria-label="Слот ${i + 1}" aria-pressed="${i === 7}" class="${i > 21 ? 'vacant' : i === 7 ? 'warm' : i === 16 ? 'lost' : ''}"><i></i></button>`)}</div></div><div class="uLine"><span data-slotlabel>Слот 08 · SSD</span><span data-slotstat>${chip('Внимание', 'warn')}</span></div></div>`
  }
  const nodeBox = (i, s) => `<span class="nodeBox">${icon(i)}${s}</span>`
  function topo(missing = false) {
    return `<div class="topo">${nodeBox('server', 'Хост')}<div class="fork"><span>${nodeBox('controller', 'A')}</span><span class="${missing ? 'broken' : ''}">${nodeBox('controller', 'B')}</span></div>${nodeBox('enclosure', 'JBOD')}</div>`
  }
  function hardware(n) {
    const stat = (ic, label, main, foot) =>
      `<div class="hardware"><div class="hardwareIcon">${icon(ic)}</div><div><div class="fine">${label}</div><b>${main}</b><div class="fine">${foot}</div></div></div>`
    switch (n) {
      case 'Drive':
        return stat('nvme', 'Слот 03 · В сети', 'NVMe · 3,84 ТБ', '34 °C · Износ 7 %')
      case 'Enclosure':
        return enclosure()
      case 'Controller':
        return `<div class="ctrlPair">${drawAll(['A', 'B'], (v, i) => `<div>${icon('controller')}<b>Узел ${v}</b><small>${i ? 'Резерв' : 'Ведущий'}</small>${bar(i ? 27 : 69, i ? colors[1] : colors[0])}<small>CPU · ${i ? 27 : 69}%</small></div>`)}</div>`
      case 'Port':
        return `<div class="portBox">${drawAll(range(6), (i) => `<button data-act="port" data-port="${i + 1}" aria-pressed="${!i}">${icon('fibre')}<span>${i + 1}</span></button>`)}</div><div data-result>FC 01 · 32 Гбит/с</div>`
      case 'NetworkLink':
        return `<div class="connection">${nodeBox('server', 'Узел A')}<span>25 Гбит/с</span>${nodeBox('switch', 'SW-1')}</div>`
      case 'Multipath':
        return `<div data-result>${topo()}</div>${toggle('Потеря пути B', false, 'switch', 'data-ctrl="mp"')}<span class="fine" data-mp>Доступны 2 пути</span>`
      case 'RAID':
        return `<div class="uLine"><b>6 × 4 ТБ</b>${pickOpt('raid', ['RAID 5', 'RAID 6', 'RAID 10'], 'RAID 6', 'Уровень RAID')}</div><div data-result>${raidInfo(2)}</div>`
      case 'StoragePool':
        return `<div class="uStack">${txt('NVMe-01', chip('В сети'))}<div class="metricNum">66 <small>/ 96 ТБ</small></div>${bar(68.75)}${txt('Свободно', '30 ТБ')}</div>`
      case 'LUN':
        return stat('lun', 'LUN 04', 'db-01 · 2 ТБ', 'Хост esx-04 · RW')
      case 'Volume':
        return stat('volume', 'Том данных', 'db-01 · 2 ТБ', 'Тонкое выделение · RAID 6')
      case 'Snapshot':
        return `<details open class="tree"><summary>${icon('volume')}db-01</summary><div>${icon('snapshot')}Сегодня · 12:00</div><div>${icon('snapshot')}Вчера · 23:00</div></details>`
      case 'Topology':
        return topo()
      case 'Replication':
        return `<div class="connection">${nodeBox('storage', 'DC-1')}<span data-result>${icon('replica')}42 мс</span>${nodeBox('storage', 'DC-2')}</div>${btn('pauseReplica', 'Пауза', 'pause', 'plain')}`
      case 'Rebuild': {
        const progress = Math.max(0, Math.min(100, Number(initial.progress ?? 68)))
        const complete = progress === 100
        const disabled = complete || initial.running ? 'disabled' : ''
        return `<div class="uStack">${txt('RAID 6 · 320 МБ/с', '<span data-result>' + progress + ' %</span>')}${bar(progress)}${btn('rebuild', complete ? 'Завершено' : 'Продолжить', 'play', 'plain', disabled)}</div>`
      }
      case 'Health':
        return `<details class="tree"><summary>${chip('1 предупреждение', 'warn', 'warning')}</summary><p>Полка 01 · Слот 08</p><p>Температура диска 61 °C</p></details>${txt('Контроллеры', '2 из 2')}${txt('Пути', '4 из 4')}`
    }
  }
  function raidInfo(parity) {
    return `<div class="raidRow">${drawAll(range(6), (i) => `<span class="${i >= 6 - parity ? 'aux' : ''}">${icon('disk')}</span>`)}</div>${txt('Расчётная ёмкость', (6 - parity) * 4 + ' ТБ')}`
  }
  const volumes = [
    ['db-01', 12],
    ['archive', 64],
    ['logs', 8],
    ['backup', 24],
  ]
  const diskList = ['NVMe-01', 'NVMe-02', 'SSD-03', 'HDD-04']
  const utable = (heads, rows) => `<div class="uTable">${table(heads, rows)}</div>`
  const listRows = (rs) =>
    rs.map(([x, v]) => txt(x, v + ' ТБ')).join('') || '<span class="fine">Совпадений нет</span>'
  function dataGrid(k = 0, sign = 1) {
    const sorted = [...volumes].sort((a, b) => sign * (k ? a[1] - b[1] : a[0].localeCompare(b[0])))
    return utable(
      ['Имя', 'ТБ'].map(
        (m, i) =>
          `<button data-act="sort" data-col="${i}" data-dir="${k === i ? sign : 0}">${m}${k === i ? (sign > 0 ? ' ↑' : ' ↓') : ''}</button>`,
      ),
      sorted.map(([name, v]) => [icon('volume') + name, v]),
    )
  }
  function widget(n, large = false) {
    const group = products[n].group
    if (products[n].recipe) return recipe3(n, large)
    if (groups[group]?.scenario) return domainWidget(n)
    if (group === 'patterns') return fragment(n)
    if (group === 'charts') return charts(n, large)
    if (group === 'infrastructure') return hardware(n)
    if (group === 'data') {
      const state = stateOf3(n)
      if (!state.rows.length) return '<div class="empty3" role="status">Нет записей</div>'
      return showRec3(state, n, large)
    }
    if (group === 'advanced' || group === 'templates') return complexWidget(n, large)
    switch (n) {
      case 'AppShell':
        return `<div class="miniShell"><b>${icon('drive')} Система 01</b>${seg('shell', ['Хранилище', 'Сеть'])}<small data-result>3 пула · 24 диска</small></div>`
      case 'Sidebar':
        return `<div class="inlineMenu">${['Пулы', 'Диски', 'Снимки'].map((v, i) => btn('sideitem', v, ['pool', 'disk', 'snapshot'][i], 'ghost', `aria-pressed="${!i}"`)).join('')}</div>`
      case 'TopBar':
        return `<div class="miniTop">${icon('components')}<b>Кластер 01</b>${ib('events', 'bell', 'Оповещения')}</div>`
      case 'Tabs':
        return `<div class="uTabs">${seg('tabitem', ['Обзор', 'Метрики', 'События'])}<span data-result>Доступно 12 ТБ</span></div>`
      case 'Breadcrumbs':
        return `<div class="uRow crumbs">${btn('crumb', 'СХД', '', 'ghost')}${icon('chevron-right')}${btn('crumb', 'Пулы', '', 'ghost')}${icon('chevron-right')}NH-01</div>`
      case 'ContextMenu':
        return `<div class="uLine">Том 01${ib('more', 'more', 'Открыть меню')}</div>`
      case 'Pagination':
        return seg('sel', ['1', '2', '3', '4', '5'])
      case 'Stepper':
        return seg('sel', ['1. Пул', '2. Диски', '3. Итог'])
      case 'CommandPalette':
        return btn('command', 'Поиск · Ctrl K', 'command', 'plain')
      case 'TreeNavigation':
        return `<details class="tree" open><summary>${icon('network')}Кластер</summary><details><summary>${icon('enclosure')}Полка 01</summary><p>NVMe-01</p><p>NVMe-02</p></details></details>`
      case 'Toast':
        return btn('toast', 'Сохранить', 'save')
      case 'Banner':
        return `<div class="notice">${icon('info')}Плановые работы в 20:00 ${ib('hideBanner', 'close', 'Закрыть')}</div>`
      case 'Alert':
        return `<div class="notice warn">${icon('warning')}Пул заполнен на 92 %</div>`
      case 'Modal':
        return btn('modal', 'Создать том', 'plus')
      case 'Confirmation':
        return btn('confirm', 'Отключить правило', 'power', 'danger')
      case 'Popover':
        return `<details class="tree"><summary>Свойства узла А</summary>${txt('Адрес', '10.0.0.11') + txt('Версия', '2.1.0')}</details>`
      case 'Drawer':
        return btn('drawer', 'Параметры тома', 'panel', 'plain')
      case 'ErrorState':
      case 'OfflineState':
        return `<div class="uCenter">${icon(n === 'ErrorState' ? 'error' : 'offline')}<b>${n === 'ErrorState' ? 'Не удалось прочитать данные' : 'Нет связи'}</b><small>Обновлено в 14:02</small>${btn('retry', 'Повторить', 'refresh', 'plain')}</div>`
      case 'LoadingState':
        return btn('create', 'Получить данные', 'refresh', 'plain')
    }
    throw Error('Неизвестный компонент ' + n)
  }

  function virtualRows(el) {
    const top = Math.max(0, Math.min(9988, Math.floor(el.scrollTop / 30) - 3)),
      rows = el.querySelector('.virtualRows')
    rows.style.transform = 'translateY(' + top * 30 + 'px)'
    rows.innerHTML = drawAll(range(12), (i) =>
      txt('vol-' + String(top + i + 1).padStart(5, '0'), ((top + i) % 32) + 1 + ' ТБ'),
    )
    el.closest('.scene').querySelector('[data-result]').textContent =
      'Строка ' + (Math.floor(el.scrollTop / 30) + 1)
  }
  function initializeControls() {
    scope.dataset.density = density
    upgradePickers3()
    scope.querySelectorAll('.virtual:not([data-init])').forEach((el) => {
      el.dataset.init = 'true'
      virtualRows(el)
      el.onscroll = () => virtualRows(el)
    })
  }
  function panels(id) {
    const small = id === 'DragDrop'
    return `<div class="tileOrganizer ${small ? 'listOrg' : ''}">${drawAll(small ? ['Метрики', 'События', 'Журнал'] : ['IOPS', 'Ёмкость', 'Задержка', 'CPU'], (name, i) => `<div draggable="true" class="movable"><div class="uLine"><span>${icon('grip')}${name}</span><div class="uRow">${!small ? ib('width', 'expand', 'Изменить ширину') : ''}${ib('movefirst', 'swap', 'Переместить выше')}</div></div>${small ? '' : `<strong>${['98 421', '66 ТБ', '0,42 мс', '72 %'][i]}</strong>${bar([84, 68, 31, 72][i], colors[i])}`}</div>`)}</div>`
  }
  function editSample(type = 'Линия', col = c.accent) {
    return type === 'Линия'
      ? trendSVG('Editor', { series: 'a', accent: col, short: true })
      : svgGraph(
          drawAll(fixedRead.slice(0, 16), (v, i) => rect(2 + i * 20, 72 - v * 0.7, 15, v * 0.7, col)),
          'Панель',
          74,
        )
  }
  function dualPlot(n) {
    return `<div class="chartBox"><div class="uLine">Чтение · тыс. IOPS <button data-act="unzoom" class="uLink" hidden>Сброс</button></div>${plot(n, trendOpts(n, 'a', true))}<div class="fine">Запись · тыс. IOPS</div>${plot(n, trendOpts(n, 'b', true))}</div>`
  }
  function complexWidget(n, large) {
    switch (n) {
      case 'DashboardGrid':
      case 'DragDrop':
        return panels(n)
      case 'PanelEditor':
        return `<div class="uRow panelOpts"><input aria-label="Заголовок" data-ctrl="panel" value="Нагрузка">${pickOpt('panel', ['Линия', 'Столбцы'], 'Линия', 'Вид графика')}<input type="color" aria-label="Цвет графика" data-ctrl="panel" value="${c.accent}"></div><b data-panelname>Нагрузка</b><div data-result>${editSample()}</div>`
      case 'TimeRange':
        return seg('period', ['15 мин', '1 час', '6 часов'], 1) + lineWidget(n, false)
      case 'SharedCursor':
        return dualPlot(n)
      case 'WorkspaceSwitcher':
        return (
          seg('role', ['Инженер', 'Оператор']) +
          `<div data-result>${txt('Активные пути', '8 / 8') + txt('Диски', '24')}</div>`
        )
      case 'ResizablePane':
        return `<div class="splitUI"><span>Список</span><button aria-label="Разделитель" role="separator" aria-orientation="vertical" aria-valuenow="45" aria-valuemin="20" aria-valuemax="80" data-resize>${icon('grip')}</button><span>Детали</span></div>`
      case 'UndoRedo':
        return `<div class="uLine" data-count="1" data-total="1">${ib('historyBack', 'undo', 'Отменить', 'disabled')}<b data-result>Панели · 1</b>${ib('historyForward', 'redo', 'Повторить', 'disabled')}</div>${btn('historyAdd', 'Добавить панель', 'plus', 'plain')}`
      case 'ShortcutEditor':
        return `<label class="formLbl">Сочетание для поиска<input data-shortcut value="Ctrl + K" readonly></label><small>Установите фокус и нажмите клавиши</small>`
      case 'ThemeEditor':
        return `<div class="uLine">Акцент<input type="color" value="${c.accent}" data-ctrl="sample" aria-label="Акцент"></div><label class="uLine">Радиус<input data-ctrl="sample" type="range" min="0" max="24" value="${t.radius.md}"></label><div class="colorSample" style="background:var(--hi);color:var(--hiOn)" data-result>Образец</div>`
      case 'PreferencesIO':
        return `<div class="uLine">${brand.name} · ${themes[T]}</div><div class="uRow">${btn('prefSave', 'Скачать', 'download', 'plain')}<label class="uBtn plain inputFile">${icon('upload')}Импорт<input type="file" accept=".json" data-ctrl="prefs"></label></div>`
      case 'Terminal':
        return `<div class="cmdBox"><div data-result>help / status / clear</div><label>› <input spellcheck="false" aria-label="Локальная команда" data-terminal autocomplete="off"></label></div>`
      case 'Wizard':
        return `<div class="walk" data-step="0">${stepUI(0)}</div>`
      case 'StorageConsole':
        return txt('NVMe-01', '66 из 96 ТБ') + bar(68.75) + enclosure()
      case 'MonitoringWall':
        return txt('Кластер 01', chip('Подключён')) + dualPlot(n)
      case 'AnalyticsDashboard':
        return txt('Пиковая нагрузка', '100 тыс. IOPS') + lineWidget(n, false)
      case 'AdminConsole':
        return ['Администратор', 'Инженер', 'Оператор'].map((l, i) => toggle(l, i !== 2)).join('')
      case 'ProductSite':
        return `<div class="productCard"><div><b>Хранилище<br>для бизнеса</b><a href="${linkTo('item-StorageConsole')}" class="uBtn">Открыть консоль</a></div><div>${base.art}</div></div>`
      case 'Account':
        return `<div class="uLine"><span class="avatar" style="--av:var(--lineA)">МК</span><input aria-label="Имя оператора" value="Мария К."></div>${toggle('Уведомления')}`
    }
    throw Error(n)
  }
  function stepUI(i, values) {
    return `<div class="uStack">${txt('Шаг ' + (i + 1) + ' / 3', ['Имя пула', 'Диски', 'Проверка'][i])}${bar(((i + 1) * 100) / 3)}${[`<input value="${esc(values?.pool || 'pool-01')}" aria-label="Имя пула">`, pickOpt('drives', ['4 диска', '6 дисков'], values?.drives || '4 диска', 'Диски'), `<span>${esc(values?.pool || 'pool-01')} · ${values?.drives || '4 диска'}</span>`][i]}<div class="uRow">${i ? btn('step-back', 'Назад', '', 'plain') : ''}${btn('step-next', i === 2 ? 'Создать' : 'Далее')}</div></div>`
  }
  function swapPick(el) {
    const others = el.parentElement.querySelectorAll('[aria-pressed]')
    others.forEach((e) => e.setAttribute('aria-pressed', String(e === el)))
  }
  function clearWidget(host) {
    let n = host.dataset.id
    host.querySelector('.scene').innerHTML = widget(n, host.classList.contains('large'))
    initializeControls()
  }
  function dataControl(el) {
    const box = el.closest('.stage'),
      ctrl = el.dataset.ctrl,
      res = box?.querySelector('[data-result]'),
      v = el.value
    if (!box) return
    const root = (s) => box.querySelector(s)
    switch (ctrl) {
      case 'raid':
        res.innerHTML = raidInfo([1, 2, 3][el.selectedIndex])
        break
      case 'mp':
        res.innerHTML = topo(el.checked)
        root('[data-mp]').textContent = el.checked ? 'Путь B недоступен · путь A активен' : 'Доступны 2 пути'
        break
      case 'dates': {
        const [a, b] = [...box.querySelectorAll('input')].map((e) => e.value)
        res.textContent = !a || !b ? 'Укажите обе даты' : b < a ? 'Конец раньше начала' : 'Период выбран'
        res.classList.toggle('badText', b < a)
        break
      }
      case 'disk-search':
        res.textContent = diskList.filter((n) => searchMatch(n, v)).join(' · ') || 'Нет совпадений'
        break
      case 'textarea':
        res.textContent = v.length + ' / 120'
        break
      case 'wwn':
        el.value = (
          v
            .replace(/[^0-9a-f]/gi, '')
            .toUpperCase()
            .slice(0, 16)
            .match(/.{1,2}/g) || []
        ).join(':')
        break
      case 'multi':
        res.textContent = box.querySelectorAll('input:checked').length
        break
      case 'bulk': {
        let count = box.querySelectorAll('input:checked').length
        const b = root('[data-act=bulkTag]')
        b.disabled = !count
        b.innerHTML = icon('tag') + 'Назначить метку · ' + count
        break
      }
      case 'progress':
        root('.uMeter i').style.width = v + '%'
        res.textContent = v + ' %'
        break
      case 'percent':
        res.textContent = v + ' %'
        break
      case 'color':
        res.textContent = v.toUpperCase()
        break
      case 'file':
        res.textContent = el.files[0]?.name || 'Выберите файл'
        break
      case 'valid': {
        let ok = /^[A-Za-z0-9-]{3,24}$/.test(v)
        res.textContent = ok ? 'Имя подходит' : '3–24 символа · латиница, цифры и дефис'
        res.classList.toggle('badText', !ok)
        el.setAttribute('aria-invalid', !ok)
        break
      }
      case 'filter':
        res.innerHTML = listRows(
          volumes.filter(([l, x]) =>
            root('select').selectedIndex === 0 ? x > +root('input').value : x < +root('input').value,
          ),
        )
        break
      case 'column':
        box
          .querySelectorAll('tr')
          .forEach((tr) => (tr.children[Number(el.dataset.i) + 1].hidden = !el.checked))
        break
      case 'log':
        box
          .querySelectorAll('.logBox p')
          .forEach((l) => (l.hidden = v !== 'Все' && !l.textContent.includes(v)))
        break
      case 'gauge':
        res.innerHTML = gauge(+v)
        break
      case 'threshold':
        repaintPlot(root('.plot'), { threshold: +v })
        break
      case 'panel':
        res.innerHTML = editSample(root('select').value, root('input[type=color]').value)
        root('[data-panelname]').textContent = root('input').value
        break
      case 'sample': {
        const color = root('[type=color]').value
        res.style.cssText =
          'background:' +
          color +
          ';color:' +
          ink(color) +
          ';border-radius:' +
          root('[type=range]').value +
          'px'
        break
      }
      case 'prefs':
        if (el.files[0] && el.files[0].size < 50000)
          el.files[0]
            .text()
            .then((raw) => {
              const obj = JSON.parse(raw)
              if (
                !Object.hasOwn(styles, obj.style) ||
                !Object.hasOwn(themes, obj.theme) ||
                !Object.hasOwn(shared.density, obj.density)
              )
                throw Error()
              density = obj.density
              go(obj.style, obj.theme)
              notify('Профиль применён')
            })
            .catch(() => notify('Не удалось прочитать профиль', false))
        else notify('Выберите небольшой JSON профиля', false)
        break
    }
  }
  listen(scope, 'input', (e) => {
    const el = e.target

    if (el.id === 'cmdText') cmdResults(el.value)
    if (el.dataset.ctrl) dataControl(el)
  })
  listen(scope, 'change', (e) => {
    let el = e.target
    if (el.dataset.ctrl === 'number')
      el.value = Math.min(1024, Math.max(1, Math.round(Number(el.value) || 1)))
    if (el.dataset.ctrl === 'c-density') {
      density = ['compact', 'regular', 'relaxed'][el.selectedIndex]
      scope.dataset.density = density
    }
  })
  let dragged = null,
    grabbing = null
  listen(scope, 'dragstart', (e) => {
    const item = e.target.closest('.movable')
    if (!item) return
    dragged = item
    e.dataTransfer.setData('text/plain', item.innerText)
    e.dataTransfer.effectAllowed = 'move'
    item.classList.add('lifting')
  })
  listen(scope, 'dragover', (e) => {
    const dest = e.target.closest('.movable')
    if (dest && dragged && dest.parentNode === dragged.parentNode) {
      e.preventDefault()
      dest.parentNode.querySelectorAll('.overTile').forEach((v) => v.classList.remove('overTile'))
      dest.classList.add('overTile')
    }
  })
  listen(scope, 'drop', (e) => {
    let dest = e.target.closest('.movable')
    if (dest && dragged && dest !== dragged && dest.parentNode === dragged.parentNode) {
      e.preventDefault()
      const p = dest.parentNode,
        k = root.ownerDocument.createTextNode('')
      p.insertBefore(k, dragged)
      p.insertBefore(dragged, dest)
      p.insertBefore(dest, k)
      k.remove()
    }
  })
  listen(scope, 'dragend', () => {
    scope.querySelectorAll('.lifting,.overTile').forEach((v) => v.classList.remove('lifting', 'overTile'))
    dragged = null
  })
  const resize = (el, n) => {
    let pct = Math.min(80, Math.max(20, Math.round(n)))
    el.parentNode.style.setProperty('--pos', pct + '%')
    el.setAttribute('aria-valuenow', pct)
  }
  listen(scope, 'pointerdown', (e) => {
    const el = e.target.closest('[data-resize]')
    if (el) {
      grabbing = el
      el.setPointerCapture(e.pointerId)
    }
  })
  listen(scope, 'pointermove', (e) => {
    if (grabbing) {
      let b = grabbing.parentElement.getBoundingClientRect()
      resize(grabbing, ((e.clientX - b.left) / b.width) * 100)
    }
  })
  for (let evt of ['pointerup', 'pointercancel']) listen(scope, evt, () => (grabbing = null))
  listen(scope, 'contextmenu', (e) => {
    const box = e.target.closest('[data-id=ContextMenu]')
    if (box) {
      e.preventDefault()
      box.querySelector('button').click()
    }
  })
  function actionMenu(n) {
    const labels = n === 'SplitButton' ? ['Из шаблона', 'Клонировать'] : ['Изменить', 'Копировать', 'В архив']
    openDialog(
      n === 'SplitButton' ? 'Создать' : 'Действия с томом',
      labels.map((v) => btn('menuCmd', v, '', 'plain')).join(''),
    )
  }
  function runClick(el, e) {
    const a = el.dataset.act,
      n = el.closest('.stage')?.dataset.id,
      d = el.closest('.stage') || q('.showcase .stage'),
      inside = (s) => d?.querySelector(s),
      res = inside('[data-result]'),
      i = +el.dataset.index
    const flip = () => {
      let on = el.getAttribute('aria-pressed') !== 'true'
      el.setAttribute('aria-pressed', String(on))
      return on
    }
    switch (a) {
      case 'dismiss':
        popup.close()
        break
      case 'replay':
        if (d) {
          if (products[n || d.dataset.id]?.group === 'data') delete recPool3[n || d.dataset.id]
          delete bag3[d.dataset.id]
          for (let z of products[d.dataset.id]?.screen?.slots || []) delete bag3[z]
          clearWidget(d)
        }
        break
      case 'sel':
      case 'sideitem':
        swapPick(el)
        break
      case 'pickChip':
      case 'favorite':
        flip()
        break
      case 'create': {
        el.disabled = true
        el.setAttribute('aria-busy', 'true')
        el.innerHTML = '<i class="uSpin"></i>Ожидание'
        break
      }
      case 'cancel':
        clearWidget(d)
        notify('Действие отменено')
        break
      case 'refresh':
        notify('Обновлено')
        break
      case 'copyName':
        clip('db-01')
        break
      case 'more':
        actionMenu(n)
        break
      case 'menuCmd':
        popup.close()
        if (el.textContent === 'Копировать') clip('db-01')
        else notify(el.textContent)
        break
      case 'delTag':
        el.remove()
        break
      case 'read':
        el.innerHTML = icon('bell')
        el.setAttribute('aria-label', 'Нет новых событий')
        notify('Нет непрочитанных событий')
        break
      case 'profile':
        openDialog(
          ['Алексей Ильин', 'Мария Коваль', 'Денис Серов'][el.dataset.profile],
          txt('Роль', ['Администратор', 'Инженер', 'Оператор'][el.dataset.profile]),
        )
        break
      case 'reveal': {
        let inp = inside('input')
        let b = inp.type === 'password'
        inp.type = b ? 'text' : 'password'
        el.innerHTML = icon(b ? 'eye-off' : 'contrast')
        el.setAttribute('aria-label', b ? 'Скрыть пароль' : 'Показать пароль')
        break
      }
      case 'inc':
      case 'dec': {
        let input = inside('input')
        input.value = Math.max(1, Math.min(1024, Number(input.value) + (a === 'inc' ? 1 : -1)))
        break
      }
      case 'shell':
      case 'role':
      case 'tabitem':
        swapPick(el)
        res.innerHTML =
          a === 'role'
            ? i
              ? txt('Активные задачи', '3') + txt('Запросы', '12')
              : txt('Активные пути', '8 / 8') + txt('Диски', '24')
            : a === 'shell'
              ? ['3 пула · 24 диска', '4 порта · 25 Гбит/с'][i]
              : ['Доступно 12 ТБ', '98 421 IOPS', '14:32 · Завершён снимок'][i]
        break
      case 'events':
        openDialog('Уведомления', showList('Timeline'))
        break
      case 'crumb':
        el.parentNode.innerHTML = el.textContent + ' ' + ib('replay', 'refresh', 'Вернуться')
        break
      case 'command':
        command()
        break
      case 'sort':
        d.querySelector('.scene').innerHTML = dataGrid(+el.dataset.col, +el.dataset.dir === 1 ? -1 : 1)
        break
      case 'editName': {
        const area = el.parentNode
        area.dataset.before = res.textContent
        area.innerHTML =
          '<input aria-label="Новое имя" maxlength="24" value="' +
          esc(res.textContent) +
          '">' +
          ib('saveName', 'check', 'Сохранить') +
          ib('undoName', 'close', 'Отменить')
        area.querySelector('input').select()
        break
      }
      case 'saveName':
      case 'undoName': {
        const v = (a === 'saveName' && inside('input').value.trim()) || el.parentNode.dataset.before
        clearWidget(d)
        inside('[data-result]').textContent = v
        break
      }
      case 'bulkTag':
        d.querySelectorAll('input:checked').forEach((x) => {
          x.checked = false
          x.closest('label').querySelector('span').textContent =
            x.closest('label').querySelector('span').textContent.replace(' · PROD', '') + ' · PROD'
        })
        dataControl(inside('input'))
        break
      case 'empty':
      case 'retry':
        d.querySelector('.scene').innerHTML = chip('В сети') + listRows(volumes.slice(0, 2))
        break
      case 'toast':
        notify('Настройки обновлены')
        break
      case 'hideBanner':
        d.querySelector('.scene').innerHTML = btn('replay', 'Показать баннер', 'refresh', 'plain')
        break
      case 'modal':
        openDialog(
          'Новый том',
          '<label class="formLbl">Имя тома<input required value="db-02"></label><div class="uRow">' +
            btn('dismiss', 'Отмена', '', 'plain') +
            btn('approve', 'Создать') +
            '</div>',
        )
        break
      case 'confirm':
        openDialog(
          'Отключить правило?',
          '<p>Подтвердите изменение.</p><div class="uRow">' +
            btn('dismiss', 'Отмена', '', 'plain') +
            btn('approve', 'Отключить', '', 'danger') +
            '</div>',
        )
        break
      case 'approve':
        popup.close()
        notify('Действие подтверждено')
        break
      case 'drawer':
        openDialog('Том db-01', hardware('Volume') + showList('Details'), true)
        break
      case 'slot': {
        const k = +el.dataset.slot
        swapPick(el)
        inside('[data-slotlabel]').textContent =
          'Слот ' + String(k).padStart(2, '0') + (k > 22 ? '' : ' · SSD')
        inside('[data-slotstat]').innerHTML =
          k > 22
            ? chip('Пусто', 'neutral')
            : k === 8
              ? chip('Внимание', 'warn')
              : k === 17
                ? chip('Ошибка', 'bad')
                : chip('Исправен')
        break
      }
      case 'port':
        swapPick(el)
        res.textContent =
          'FC 0' + el.dataset.port + ' · ' + (el.dataset.port === '5' ? 'Нет связи' : '32 Гбит/с')
        break
      case 'pauseReplica': {
        const off = flip()
        res.innerHTML = off ? 'Пауза' : icon('replica') + '42 мс'
        el.innerHTML = off ? icon('play') + 'Продолжить' : icon('pause') + 'Пауза'
        break
      }
      case 'rebuild': {
        el.disabled = true
        break
      }
      case 'series': {
        let parent = el.parentNode,
          vals = parent.querySelectorAll('button')
        if (
          el.getAttribute('aria-pressed') === 'true' &&
          parent.querySelectorAll('[aria-pressed=true]').length === 1
        )
          return
        flip()
        repaintPlot(inside('.plot'), {
          series: vals[0].ariaPressed === 'false' ? 'b' : vals[1].ariaPressed === 'false' ? 'a' : 'both',
        })
        break
      }
      case 'unzoom':
        zoomStage(el)
        break
      case 'period':
        swapPick(el)
        repaintPlot(inside('.plot'), { minutes: [15, 60, 360][i], start: 0, end: lastPoint })
        inside('[data-act=unzoom]').hidden = true
        break
      case 'width':
        el.closest('.movable').classList.toggle('doubleTile')
        break
      case 'movefirst': {
        const tile = el.closest('.movable')
        if (tile.previousElementSibling) tile.parentNode.insertBefore(tile, tile.previousElementSibling)
        else tile.parentNode.append(tile)
        el.focus({ preventScroll: true })
        break
      }
      case 'historyBack':
      case 'historyForward':
      case 'historyAdd': {
        let node = inside('[data-count]'),
          v = +node.dataset.count + (a === 'historyBack' ? -1 : 1)
        if (a === 'historyAdd') node.dataset.total = v
        node.dataset.count = v
        res.textContent = 'Панели · ' + v
        inside('[data-act=historyBack]').disabled = v === 1
        inside('[data-act=historyForward]').disabled = v === +node.dataset.total
        break
      }
      case 'prefSave':
        saveAs(asJSON({ style: S, theme: T, density }), 'preferences.json')
        break
      case 'step-next':
      case 'step-back': {
        const walk = inside('.walk'),
          step = +walk.dataset.step
        if (!step) walk.dataset.pool = inside('input').value.trim() || 'pool-01'
        if (step === 1) walk.dataset.drives = inside('select').value
        let j = step + (a === 'step-back' ? -1 : 1)
        if (j > 2) {
          notify('Настройки пула готовы')
          clearWidget(d)
        } else {
          walk.dataset.step = j
          walk.innerHTML = stepUI(j, walk.dataset)
        }
        break
      }
    }
  }
  listen(scope, 'click', (e) => {
    const el = e.target.closest('[data-act]')
    if (el) runClick(el, e)
    if (e.target === popup) {
      let r = popup.getBoundingClientRect()
      if (e.clientX < r.x || e.clientY < r.y || e.clientX > r.right || e.clientY > r.bottom) popup.close()
    }
  })
  listen(scope, 'keydown', (e) => {
    let x = e.target
    if (x.hasAttribute('data-shortcut') && e.key !== 'Tab') {
      e.preventDefault()
      if (e.key === 'Escape') {
        x.blur()
        return
      }
      if (!['Control', 'Alt', 'Shift', 'Meta'].includes(e.key))
        x.value = [
          e.ctrlKey ? 'Ctrl' : '',
          e.metaKey ? '⌘' : '',
          e.altKey ? 'Alt' : '',
          e.shiftKey ? 'Shift' : '',
          e.key.toUpperCase(),
        ]
          .filter(Boolean)
          .join(' + ')
      return
    }
    if (name === 'CommandPalette' && (e.ctrlKey || e.metaKey) && e.code === 'KeyK' && !drawer.open) {
      e.preventDefault()
      command()
      return
    }
    if (x.id === 'cmdText' && e.key === 'Enter') {
      e.preventDefault()
      q('#cmdList a,#cmdList button')?.click()
    }
    if (x.hasAttribute('data-resize') && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault()
      resize(x, +x.getAttribute('aria-valuenow') + (e.key === 'ArrowRight' ? 2 : -2))
    }
    if (x.matches('[data-terminal]') && e.key === 'Enter') {
      const cmd = x.value.trim().toLowerCase()
      const out = x.closest('.scene').querySelector('[data-result]')
      out.textContent =
        cmd === 'clear'
          ? ''
          : cmd === 'help'
            ? 'status · сведения о кластере / clear · очистить'
            : cmd === 'status'
              ? 'Кластер · 2/2 узла · online'
              : 'Неизвестная команда · help'
      x.value = ''
    }
    if (x.closest('[data-id=InlineEdit]') && x.matches('input') && ['Escape', 'Enter'].includes(e.key))
      x.parentNode.querySelector('[data-act=' + (e.key === 'Escape' ? 'undoName' : 'saveName') + ']').click()
    if (x.matches('.plot')) {
      const { start, end } = JSON.parse(x.dataset.opt)
      let pos = Number(x.dataset.cursor || Math.floor((start + end) / 2))
      if (e.key === 'Escape' || e.key === '-') {
        zoomStage(x)
        hideProbe(x)
      } else if (e.key === '+' || e.key === '=') {
        const w = Math.max(1, Math.floor((end - start) / 4))
        zoomStage(x, Math.max(start, pos - w), Math.min(end, pos + w))
      } else if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
        e.preventDefault()
        runProbe(x, Math.min(end, Math.max(start, pos + (e.key === 'ArrowRight' ? 1 : -1))))
      }
    }
  })

  // Составные компоненты и предметные сценарии. Данные не покидают браузер.
  const cell = (label, val, hint = '', ic = '') =>
    `<div class="statCell"><span>${ic ? icon(ic) : ''}${label}</span><strong>${val}</strong>${hint ? `<small>${hint}</small>` : ''}</div>`
  const num2 = (i) => String(i).padStart(2, '0')
  const rowL = (...a) => '<div class="labRow">' + a.join('') + '</div>'
  const lineL = (...a) => '<div class="labRow apart">' + a.join('') + '</div>'
  const statL = (...a) => '<div class="statList">' + a.join('') + '</div>'
  const boxL = (title, body, extra = '') =>
    `<section class="labBox">${title ? lineL('<h3>' + title + '</h3>', extra) : ''}${body}</section>`
  const act = (key, text, ic = '', kind = 'plain', off = false, extra = '') =>
    `<button type="button" class="uBtn ${kind}" data-lab="${key}" ${off ? 'disabled' : ''} ${extra}>${ic ? icon(ic) : ''}${text}</button>`
  const pressL = (key, label, on, cl = '', attrs = '') =>
    `<button type="button" ${attrs} class="${cl}" aria-pressed="${!!on}" data-lab="${key}">${label}</button>`
  const tabsL = (key, labels, v) =>
    '<div class="labTabs">' + drawAll(labels, (m, i) => pressL(key + ':' + i, m, i === v)) + '</div>'
  const tape = (items) =>
    `<div class="labTape">${drawAll(items, ([name, v, color]) => `<i style="flex:${v};background:${color}" title="${name} · ${v}"></i>`)}</div>${legend(
      items.map(([name, v]) => name + ' ' + v),
      items.map((a) => a[2]),
    )}`
  const volumeTape = (a, b, c) =>
    tape([
      ['Данные', a, colors[0]],
      ['Резерв', b, colors[1]],
      ['Свободно', c, 'var(--lineC)'],
    ])
  const pathSet = (a, b) =>
    ['A', 'B']
      .map((l, k) =>
        lineL(
          rowL(icon('server'), 'Узел ' + l, icon('right'), icon('sas')),
          [a, b][k] ? chip('12 Гбит/с') : chip('Нет пути', 'bad', 'path-off'),
        ),
      )
      .join('')
  const sensorsL = () =>
    statL(
      cell('Питание', '2 / 2', 'БП A + B', 'psu'),
      cell('Обдув', '4 / 4', '4 120 об/мин', 'fan'),
      cell('Вход', '23 °C', 'В норме', 'temperature'),
    )
  const ticketL = (k, name, person, time, urgent) =>
    `<div class="ticketL">${lineL('<small>T-' + k + '</small>', chip(time, urgent ? 'warn' : 'neutral', 'timer'))}<b>${name}</b>${rowL(icon('user'), person)}</div>`
  const monthsL = (busy, sel = -1) =>
    `<div class="miniLane">${drawAll(range(9), (i) => `<span class="${busy.includes(i) ? 'busy' : ''} ${i === sel ? 'chosen' : ''}">${9 + i}</span>`)}</div>`
  function fragment(n) {
    const samples = {
      MetricToken: () =>
        statL(
          cell('Задержка p99', '0,82 мс', '−0,14 мс за час', 'activity'),
          cell('Пиковая', '1,12 мс', '13:25', 'trend-up'),
        ),
      CapacitySegments: () => lineL('<b>Занято 70 %</b>', '80 ТиБ') + volumeTape(48, 8, 24),
      PathMatrix: () => pathSet(true, false),
      SensorBank: sensorsL,
      SlotMatrix: () =>
        `<div class="miniCells">${drawAll(range(18), (i) => `<span class="${[1, 9, 10, 12].includes(i) ? 'vacant' : ''}">${'ABC'[Math.floor(i / 6)] + ((i % 6) + 1)}</span>`)}</div>` +
        legend(['Занято', 'Пусто'], [colors[0], 'var(--line)']),
      CompareTable: () =>
        utable(
          ['', 'NVMe-A', 'SSD-B', 'Δ'],
          [
            ['ТиБ', '48', '32', '+16'],
            ['Томов', '9', '6', '+3'],
            ['Дисков', '12', '12', '0'],
          ],
        ),
      PropertyGrid: () => txt('Контроллер', 'B') + txt('Серийный №', 'KTA-204-17') + txt('FC', '32 Гбит/с'),
      RelationMap: () =>
        rowL(icon('pool'), '01', icon('right'), icon('volume'), '02', icon('right'), icon('server'), 'DB'),
      EventRibbon: () =>
        lineL('09:00', '15:00') +
        tape([
          ['Норма, ч', 4, colors[1]],
          ['Сбой, ч', 1, 'var(--warnP)'],
          ['Нет данных, ч', 1, 'var(--line)'],
        ]),
      ActivityFeed: () =>
        txt('13:47 · Игорь', 'На проверку') +
        txt('12:33 · Анна', 'В работе') +
        txt('12:04 · Игорь', 'Создано'),
      ChangeSet: () =>
        lineL('<b>Изменения</b>', chip('2 поля', 'neutral')) +
        txt('Реплики', '2 → 3') +
        txt('Лимит', '4 → 8 ТБ'),
      PermissionCell: () => txt('Аналитик', chip('Чтение', 'good', 'check')) + txt('Отчёты', 'Из группы'),
      QueueCard: () => ticketL(182, 'Проверка доставки', 'Анна', 'Осталось 2 ч', true),
      BookingLane: () => txt('Переговорная 02', '10–12 ч') + monthsL([1, 2]),
      StepGraph: () =>
        rowL(chip('Сборка'), icon('right'), chip('Тест', 'bad'), icon('right'), chip('Выпуск', 'neutral')),
      ProductPrice: () =>
        txt('Кабель DAC', '12 шт.') +
        rowL('<strong>2 400 ₽</strong>', '<s>2 900 ₽</s>', chip('−17 %', 'good')),
      ItemStepper: () =>
        `<div class="labRow" data-qty="3">${act('step:-1', '', 'minus', 'plain tiny', false, 'aria-label="Уменьшить"')}<output>3 из 8 шт.</output>${act('step:1', '', 'plus', 'plain tiny', false, 'aria-label="Увеличить"')}</div>`,
      ApprovalCard: () =>
        txt('Проверка редактором', '1 / 2') +
        bar(50) +
        lineL(chip('Игорь', 'good', 'check'), chip('Анна', 'warn', 'clock')),
      ReviewThread: () =>
        '<div class="labQuote">Срок доставки</div>' +
        txt('Анна', '12:03') +
        'Уточните, считаются ли выходные.',
      MultiFacet: () =>
        txt('Регион', 'Центр · 12') + txt('Склад', 'Восток · 4') + txt('В наличии', chip('3 позиции')),
    }
    return '<div class="patternL">' + samples[n]() + '</div>'
  }
  function related(names, title) {
    return names?.length
      ? `<div class="relL"><b>${title}</b>${drawAll(names.slice(0, 8), (n) => `<a href="${linkTo('item-' + n)}">${products[n].title}${icon('chevron-right')}</a>`)}</div>`
      : ''
  }
  const labs = {},
    factories = {},
    renderers = {},
    labActions = {}
  function refreshLab(focus) {
    const n = specName(),
      target = q('#labRoot')
    if (!target || target.dataset.id !== n) return
    const scrollers = [...target.querySelectorAll('.labScroll')].map((e) => [e.scrollLeft, e.scrollTop])
    target.innerHTML = renderers[n](labs[n])
    target.querySelectorAll('.labScroll').forEach((el, i) => {
      if (scrollers[i]) el.scrollTo(...scrollers[i])
    })
    if (focus) {
      const src = target.querySelector('[data-lab="' + focus + '"]')
      if (src && !src.disabled) src.focus({ preventScroll: true })
      else {
        target.tabIndex = -1
        target.focus({ preventScroll: true })
      }
    }
  }
  function doLab(key, e = {}) {
    const [a, v, w] = key.split(':'),
      n = specName(),
      s = labs[n]
    if (!s) return
    if (a === 'restore') {
      labs[n] = n === 'WorkspaceStudio' ? profileDefault() : factories[n]()
      notify('Исходные данные восстановлены')
    } else if (labActions[n](s, a, v, w, e) === false) return
    refreshLab(key)
  }
  listen(scope, 'click', (e) => {
    const b = e.target.closest('[data-lab]')
    if (!b) return
    if (b.dataset.lab.startsWith('step:')) {
      const row = b.parentNode,
        v = +row.dataset.qty + Number(b.dataset.lab.split(':')[1])
      row.dataset.qty = v
      row.querySelector('output').textContent = v + ' из 8 шт.'
      row.firstElementChild.disabled = !v
      row.lastElementChild.disabled = v === 8
      return
    }
    doLab(b.dataset.lab, e)
  })
  const listL = (head, rows) => `<div class="labScroll">${table(head, rows)}</div>`
  const freeL = (p) => p.total - p.data - p.res
  factories.ObjectExplorer = () => ({
    id: 0,
    tab: 0,
    view: 0,
    checks: [0, 1],
    pools: ['NVMe-01', 'Flash-02', 'Archive-A', 'Backup-B', 'ERP-east', 'Media'].map((name, i) => {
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
        event: ['Сверка данных завершена', 'Проверка ёмкости'],
        disks: [12, 10, 16, 2, 6, 8][i],
        locked: i === 3,
      }
    }),
  })
  const poolStatus = (p) =>
    p.locked
      ? chip('Чтение', 'warn', 'lock')
      : freeL(p) / p.total < 0.15
        ? chip('Мало места', 'warn')
        : chip('Доступен')
  function poolDetail(s) {
    const p = s.pools[s.id],
      free = freeL(p)
    const pages = [
      () =>
        `${lineL('<b>Распределение ёмкости</b>', p.total + ' ТиБ')}${volumeTape(p.data, p.res, free)}<div class="ruleL"></div>${txt('Тип защиты', 'RAID ' + p.raid)}${txt('Последнее событие', p.event[0])}`,
      () =>
        listL(
          ['Том', 'Размер', 'Размещение'],
          p.vols.map(([name, size]) => [esc(name), size + ' ТиБ', 'Thick']),
        ),
      () =>
        `<div class="stage bare" data-id="TimeSeries"><div class="scene">${lineWidget('TimeSeries', true)}</div></div>`,
      () => drawAll(p.event, (t, k) => txt('#' + num2(p.event.length - k), esc(t))),
      () =>
        txt('ID', 'P-' + num2(s.id + 1)) +
        txt('Владелец', s.id % 2 ? 'Узел B' : 'Узел A') +
        txt('Защита', 'RAID ' + p.raid) +
        txt('Всего', p.total + ' ТиБ') +
        txt('Режим', p.locked ? 'Чтение' : 'Чтение и запись'),
    ]
    return boxL(
      p.name,
      statL(
        cell('Занято', Math.round((100 * (p.data + p.res)) / p.total) + ' %', 'С резервом'),
        cell('Свободно', free + ' ТиБ', 'Доступно'),
        cell('Диски', p.disks, 'RAID ' + p.raid),
        cell('Тома', p.vols.length, 'Thick'),
      ) +
        lineL(poolStatus(p), act('newvol', 'Создать том', 'plus', '', p.locked || !free)) +
        tabsL('tab', ['Сводка', 'Тома', 'IOPS', 'События', 'Свойства'], s.tab) +
        pages[s.tab](),
      chip('P-' + num2(s.id + 1), 'neutral', 'pool'),
    )
  }
  renderers.ObjectExplorer = (s) => {
    const records = s.pools.map((p, i) => [
      pressL(
        'mark:' + i,
        icon(s.checks.includes(i) ? 'check' : 'plus'),
        s.checks.includes(i),
        'markL',
        'aria-label="Сравнить ' + p.name + '"',
      ),
      pressL('pick:' + i, p.name, s.id === i, 'pickL'),
      poolStatus(p),
      `<div class="poolFill">${bar((100 * freeL(p)) / p.total)}${freeL(p)} ТиБ</div>`,
    ])
    let comp = s.checks.map((i) => s.pools[i])
    const compare =
      comp.length > 1
        ? listL(
            ['Параметр', ...comp.map((p) => p.name)],
            [
              'Объём, ТиБ',
              'Данные, ТиБ',
              'Свободно, ТиБ',
              'Разница с первым, ТиБ',
              'Защита',
              'Диски',
              'Тома',
            ].map((m, i) => [
              m,
              ...comp.map(
                (p) =>
                  [
                    p.total,
                    p.data,
                    freeL(p),
                    freeL(p) - freeL(comp[0]),
                    'RAID ' + p.raid,
                    p.disks,
                    p.vols.length,
                  ][i],
              ),
            ]),
          )
        : 'Отметьте минимум два пула кнопками в первом столбце.'
    const list = boxL(
      'Пулы · 6',
      listL(['<span title="Сравнение">±</span>', 'Пул', 'Состояние', 'Свободно'], records),
      chip('Выбрано ' + s.checks.length, 'neutral'),
    )
    return (
      lineL(
        tabsL('view', ['Рядом', 'В столбец', 'Сравнение'], s.view),
        '<small>Ctrl / Shift · множественный выбор</small>',
      ) +
      `<div class="${!s.view ? 'labSplit' : 'labStack'}">${list}${s.view === 2 ? boxL('Сравнение пулов', compare) : poolDetail(s)}</div>`
    )
  }
  labActions.ObjectExplorer = (s, a, v, w, e) => {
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
        'Новый том · ' + p.name,
        `<div class="labStack"><label>Имя тома<input id="volName" value="vol-${num2(p.vols.length + 1)}" maxlength="32"></label><label>Размер, ТиБ<input id="volSize" type="number" min="1" max="${freeL(p)}" value="1"></label>${txt('Свободно', freeL(p) + ' ТиБ')}${act('commitvol', 'Создать', 'plus', '')}</div>`,
      )
      return false
    }
    if (a === 'commitvol') {
      const name = q('#volName').value.trim(),
        sz = +q('#volSize').value
      if (
        !/^[a-zа-яё0-9._-]{1,32}$/i.test(name) ||
        p.vols.some((v) => v[0].toLowerCase() === name.toLowerCase()) ||
        !Number.isInteger(sz) ||
        sz < 1 ||
        sz > freeL(p) ||
        p.locked
      ) {
        q('#popstatus').textContent =
          'Укажите уникальное имя без пробелов и целый размер от 1 до ' + freeL(p) + ' ТиБ'
        return false
      }
      p.vols.push([name, sz])
      p.data += sz
      p.event.unshift('Создан том ' + name + ' · ' + sz + ' ТиБ')
      popup.close()
      s.tab = 1
      notify('Том добавлен')
    }
  }

  const slotColors = ['var(--goodP)', 'var(--warnP)', 'var(--badP)', 'var(--muted)', 'var(--muted)'],
    slotLabels = ['Исправен', 'Потерян путь', 'Отказ', 'Нет данных', 'Пусто']
  const healthL = (s, i) => (i >= 22 ? 4 : i === 20 ? 3 : i === 16 ? 2 : s.lost.includes(i) ? 1 : 0)
  const tL = (i) => (i === 16 ? 53 : i >= 22 || i === 20 ? null : 27 + ((i * 11) % 16))
  const slotName = (i) => 'Слот ' + num2(i + 1)
  const badgeL = (h) =>
    chip(
      slotLabels[h],
      ['good', 'warn', 'bad', 'neutral', 'neutral'][h],
      ['success', 'path-off', 'error', 'help', 'minus'][h],
    )
  factories.EquipmentMap = () => ({ id: 7, view: 0, filter: 0, lost: [7], led: [] })
  function slotL(s, i) {
    const h = healthL(s, i),
      temp = tL(i),
      led = s.led.includes(i),
      hot = s.view === 2
    return `<button type="button" class="slotL h${h} ${hot ? 'thermal' : ''} ${led ? 'led' : ''}" aria-label="${slotName(i)} · ${slotLabels[h]}${led ? ' · поиск' : ''}" data-lab="slot:${i}" aria-pressed="${s.id === i}" style="--state:${slotColors[h]};--heat:${temp ? (temp > 46 ? 'var(--badP)' : temp > 37 ? 'var(--warnP)' : '#2099bc') : 'var(--muted)'}"><span>${num2(i + 1)}</span>${hot ? '<b>' + (temp ? temp + '°' : '—') + '</b>' : h === 4 ? '—' : h === 3 ? '?' : `<i></i><em></em><em></em><em></em><small>${h === 2 ? '×' : h === 1 ? '!' : '••'}</small>`}</button>`
  }
  renderers.EquipmentMap = (s) => {
    const i = s.id,
      h = healthL(s, i),
      temp = tL(i),
      led = s.led.includes(i),
      matches = (k) =>
        !s.filter ||
        (s.filter === 1 && [1, 2, 3].includes(healthL(s, k))) ||
        (s.filter === 2 && s.led.includes(k))
    const visible = range(24).filter(matches),
      none = visible.length === 0
    const physical = `<div class="chassisL ${s.view === 2 ? 'tempL' : ''}">${drawAll(range(24), (k) => `<div class="${matches(k) ? '' : 'dimL'}">${slotL(s, k)}</div>`)}</div>`
    const view = [0, 2].includes(s.view)
      ? physical
      : listL(
          s.view === 1
            ? ['Отсек', 'Состояние', 'Тип', 'Нагрев', 'Поиск']
            : ['Отсек', 'Узел A', 'Узел B', 'Итог'],
          visible.map((k) => {
            const st = healthL(s, k),
              label = pressL('slot:' + k, slotName(k), s.id === k, 'pickL'),
              empty = st === 3 ? '?' : '—'
            return s.view === 1
              ? [
                  label,
                  badgeL(st),
                  st < 3 ? 'SAS SSD' : '—',
                  tL(k) ? tL(k) + ' °C' : '—',
                  s.led.includes(k) ? 'Вкл.' : '—',
                ]
              : [
                  label,
                  st > 2 ? empty : st < 2 ? chip('Активен') : chip('Отказ', 'bad'),
                  st > 2 ? empty : st === 0 ? chip('Активен') : chip('Нет пути', 'bad'),
                  badgeL(st),
                ]
          }),
        )
    const side = boxL(
      slotName(i),
      lineL(badgeL(h), led ? chip('Поиск', 'neutral', 'crosshair') : '') +
        (h < 3
          ? txt('Носитель', 'SAS SSD · 3,84 ТБ') +
            txt('Серийный №', 'S24-D' + num2(i + 1)) +
            txt('Температура', temp + ' °C') +
            '<div class="ruleL"></div>' +
            pathSet(h < 2, h === 0)
          : h === 3
            ? 'Опрос не завершён. Наличие диска неизвестно.'
            : 'В отсеке нет носителя.') +
        rowL(
          act('led', led ? 'Убрать подсветку' : 'Подсветить', 'crosshair', '', h > 2),
          act('path', h === 1 ? 'Вернуть путь B' : 'Отключить путь B', 'multipath', 'plain', h > 1),
        ),
      icon('ssd'),
    )
    return (
      lineL(
        tabsL('view', ['Панель', 'Таблица', 'Температура', 'Пути'], s.view),
        tabsL('filter', ['Все', 'Проблемы', 'Поиск'], s.filter),
      ) +
      `<div class="labSplit wideL">${boxL('Полка S-24', view + (none ? 'По этому фильтру нет отсеков.' : !matches(i) ? 'Выбранный слот вне фильтра. Выбор сохранён.' : '') + rowL(...slotLabels.map((a, i) => badgeL(i))) + sensorsL(), '<small>2U · 24 отсека · SAS 12G</small>')}${side}</div>`
    )
  }
  labActions.EquipmentMap = (s, a, v) => {
    if (a === 'view' || a === 'filter') s[a] = +v
    if (a === 'slot') s.id = +v
    if (a === 'led' || a === 'path') {
      const list = s[a === 'led' ? 'led' : 'lost']
      list.includes(s.id) ? list.splice(list.indexOf(s.id), 1) : list.push(s.id)
    }
  }
  factories.WarehouseMap = () => ({ id: 4, view: 0, qty: range(24).map((i) => (7 * i + 4) % 13), picked: 0 })
  const addr = (i) => 'A' + (1 + Math.floor(i / 6)) + '-' + num2(1 + (i % 6))
  renderers.WarehouseMap = (s) => {
    const qty = s.qty[s.id],
      total = s.qty.reduce((a, b) => a + b),
      blocked = s.id === 9
    const map = `<div class="stockL">${drawAll(s.qty, (q, i) => pressL('select:' + i, `<span>${addr(i)}</span><strong>${i === 9 ? icon('lock') : s.view ? Math.round((q / 12) * 100) + ' %' : q + ' шт.'}</strong>${bar((q / 12) * 100, i === 9 ? 'var(--warnP)' : 'var(--hi)')}`, i === s.id, q ? '' : 'vacant'))}</div>`
    return (
      statL(
        cell('Остаток', total + ' шт.', '24 ячейки', 'warehouse'),
        cell('Свободно', 288 - total + ' мест', 'Включая блокировки'),
        cell('В подборе', s.picked + ' шт.', 'Волна 08', 'parcel'),
      ) +
      `<div class="labSplit wideL">${boxL('Сектор A', map, tabsL('view', ['Остаток', 'Загрузка'], s.view))}${boxL('Ячейка ' + addr(s.id), statL(cell('Остаток', qty + ' / 12', 'шт.')) + bar((qty / 12) * 100) + txt('Статус', blocked ? chip('Блокировка', 'warn') : qty ? chip('Доступна') : chip('Пусто', 'neutral')) + act('take', 'В подбор · 1 шт.', 'plus', '', !qty || blocked))}</div>`
    )
  }
  labActions.WarehouseMap = (s, a, v) => {
    if (a === 'take' && s.qty[s.id] && s.id !== 9) {
      s.qty[s.id]--
      s.picked++
    } else if (a === 'view') s.view = +v
    else s.id = +v
  }
  const boardTasks = [
    'Проверить накладную',
    'Согласовать поставку',
    'Подключить филиал',
    'Проверить задержку',
    'Подготовить отчёт',
    'Заказать расходники',
  ]
  const historyL = () => ({ past: [], future: [] }),
    snapL = (v) => JSON.parse(JSON.stringify(v))
  function mutateL(s, change) {
    s.past.push(snapL(s.values))
    if (s.past.length > 80) s.past.shift()
    s.future = []
    change(s.values)
  }
  function travelL(s, a) {
    const from = a === 'undo' ? s.past : s.future,
      other = a === 'undo' ? s.future : s.past
    if (from.length) {
      other.push(snapL(s.values))
      s.values = from.pop()
    }
  }
  const controlsL = (s) =>
    rowL(
      act('undo', 'Отменить', 'undo', 'plain', !s.past.length),
      act('redo', 'Повторить', 'redo', 'plain', !s.future.length),
    )
  factories.ServiceBoard = () => ({ ...historyL(), values: [0, 0, 1, 1, 2, 2] })
  const taskState = ['Очередь', 'В работе', 'Решено']
  renderers.ServiceBoard = (s) =>
    lineL(controlsL(s), '<small>Перетащите карточку или нажмите стрелку</small>') +
    `<div class="lanesL">${drawAll(taskState, (title, i) => {
      const ids = range(6).filter((k) => s.values[k] === i)
      return `<section class="queueL" data-dest="${i}">${lineL('<h3>' + title + '</h3>', chip(ids.length + (i === 1 ? ' из 3' : ''), i === 1 && ids.length === 3 ? 'warn' : 'neutral'))}${drawAll(ids, (k) => `<article draggable="true" data-move="${k}">${ticketL(182 + k, boardTasks[k], ['Анна', 'Игорь', 'Ольга'][k % 3], i === 2 ? 'Готово' : k + 1 + ' ч', !k && i !== 2)}${lineL(act('move:' + k + ':' + (i - 1), '', 'left', 'plain tiny', !i, 'aria-label="Вернуть T-' + (182 + k) + '"'), icon('grip'), act('move:' + k + ':' + (i + 1), '', 'right', 'plain tiny', i === 2, 'aria-label="Далее T-' + (182 + k) + '"'))}</article>`)}${!ids.length ? '<small>Перенесите сюда заявку</small>' : ''}</section>`
    })}</div>` +
    txt(
      'Последнее изменение',
      s.past.length ? boardTasks[s.past.at(-1).findIndex((v, i) => v !== s.values[i])] : 'Исходная очередь',
    )
  labActions.ServiceBoard = (s, a, v, w) => {
    if (a === 'move') {
      if (+w < 0 || +w > 2 || s.values[+v] === +w) return false
      if (+w === 1 && s.values.filter((x) => x === 1).length >= 3) {
        notify('Лимит достигнут. Завершите одно из активных обращений.', false)
        return false
      }
      mutateL(s, (values) => (values[+v] = +w))
    } else travelL(s, a)
  }
  const roomsL = ['Орион', 'Сфера', 'Атлас', 'Маяк']
  factories.ResourcePlanner = () => ({
    room: 0,
    time: 3,
    len: 2,
    booked: [],
    busy: [
      [0, 1, 2, 6],
      [1, 4, 5, 8],
      [0, 2, 5, 7],
      [2, 3, 6, 7],
    ],
  })
  const occupiedL = (s, r, h) =>
    s.busy[r].includes(h) || s.booked.some(([k, a, len]) => k === r && h >= a && h < a + len)
  const clashL = (s) => s.time + s.len > 9 || range(s.len).some((i) => occupiedL(s, s.room, s.time + i))
  renderers.ResourcePlanner = (s) =>
    boxL(
      'Рабочий день · 09:00 – 18:00',
      listL(
        ['Зал', ...range(9).map((i) => num2(i + 9) + ':00')],
        roomsL.map((r, j) => [
          r,
          ...range(9).map((h) =>
            pressL(
              'start:' + j + ':' + h,
              occupiedL(s, j, h) ? 'Занято' : 'Своб.',
              s.room === j && h >= s.time && h < s.time + s.len,
              'bookingL ' + (occupiedL(s, j, h) ? 'busy' : ''),
              'aria-label="' +
                r +
                ' · ' +
                num2(h + 9) +
                ':00 · ' +
                (occupiedL(s, j, h) ? 'Занято' : 'Свободно') +
                '"',
            ),
          ),
        ]),
      ),
      tabsL('len', ['1 ч', '2 ч', '3 ч'], s.len - 1),
    ) +
    boxL(
      roomsL[s.room],
      lineL(
        rowL(
          num2(s.time + 9) + ':00 — ' + num2(s.time + 9 + s.len) + ':00',
          clashL(s) ? chip(s.time + s.len > 9 ? 'После 18:00' : 'Пересечение', 'bad') : chip('Свободно'),
        ),
        act('book', 'Забронировать', 'event', '', clashL(s)),
      ),
    ) +
    boxL(
      'Мои бронирования',
      s.booked.length
        ? drawAll(s.booked, ([k, h, l]) => txt(roomsL[k], num2(h + 9) + ':00 — ' + num2(h + 9 + l) + ':00'))
        : 'Пока нет бронирований',
      act('release', 'Снять последнюю', 'undo', 'plain', !s.booked.length),
    )
  labActions.ResourcePlanner = (s, a, v, w) => {
    if (a === 'start') {
      s.room = +v
      s.time = +w
    }
    if (a === 'len') s.len = 1 + +v
    if (a === 'book' && !clashL(s)) s.booked.push([s.room, s.time, s.len])
    if (a === 'release') s.booked.pop()
  }
  const rolesL = ['Гость', 'Аналитик', 'Оператор', 'Владелец'],
    rightsL = ['Просмотр', 'Отчёты', 'Выгрузка', 'Изменение', 'Удаление'],
    decisionL = ['По роли', 'Разрешить', 'Запретить']
  factories.AccessMatrix = () => ({ base: Array(20).fill(0), settled: Array(20).fill(0), version: 1 })
  renderers.AccessMatrix = (s) => {
    const changes = s.base.map((v, i) => (v !== s.settled[i] ? i : -1)).filter((i) => i >= 0)
    return (
      boxL(
        'Политика доступа · v' + s.version,
        listL(
          ['Действие', ...rolesL],
          rightsL.map((a, j) => [
            a,
            ...rolesL.map((n, k) => {
              const i = j * 4 + k,
                v = s.base[i],
                allowed = v === 1 || (!v && j <= [0, 1, 3, 4][k])
              return act(
                'right:' + i,
                decisionL[v],
                k === 3 ? 'lock' : allowed ? 'check' : 'ban',
                'grantL ' + (allowed ? 'yes' : 'no') + (changes.includes(i) ? ' dirty' : ''),
                k === 3,
                `aria-label="${n}, ${a}, ${decisionL[v]}, ${allowed ? 'да' : 'нет'}"`,
              )
            }),
          ]),
        ) +
          rowL(
            chip('Доступ есть', 'good', 'check'),
            chip('Доступа нет', 'bad', 'ban'),
            chip('Владелец защищён', 'neutral', 'lock'),
          ),
      ) +
      boxL(
        'Изменения · ' + changes.length,
        drawAll(changes, (i) =>
          txt(
            rolesL[i % 4] + ' · ' + rightsL[Math.floor(i / 4)],
            decisionL[s.settled[i]] + ' → ' + decisionL[s.base[i]],
          ),
        ) || 'Черновик совпадает с текущей версией',
        rowL(
          act('cancel', 'Отменить', '', 'plain', !changes.length),
          act('apply', 'Применить', 'check', '', !changes.length),
        ),
      )
    )
  }
  labActions.AccessMatrix = (s, a, v) => {
    if (a === 'right' && v % 4 !== 3) s.base[v] = (s.base[v] + 1) % 3
    if (a === 'cancel') s.base = s.settled.slice()
    if (a === 'apply') {
      s.settled = s.base.slice()
      s.version++
      notify('Матрица обновлена')
    }
  }

  const stagesL = ['Сборка', 'Тесты', 'Анализ', 'Упаковка', 'Выпуск'],
    depL = [[], [0], [0], [1, 2], [3]]
  factories.PipelineMonitor = () => ({
    id: 1,
    done: [true, false, true, false, false],
    attempts: [1, 1, 1, 0, 0],
  })
  renderers.PipelineMonitor = (s) => {
    const i = s.id,
      ready = (k) => depL[k].every((p) => s.done[p]),
      status = (k) =>
        s.done[k]
          ? chip('Готово')
          : k === 1
            ? chip('Ошибка', 'bad')
            : ready(k)
              ? chip('К запуску', 'neutral')
              : chip('Ожидание', 'warn')
    const node = (k) => pressL('select:' + k, `<b>${stagesL[k]}</b>${status(k)}`, i === k, 'jobL')
    return (
      boxL(
        'Сборка №184',
        `<div class="labScroll"><div class="jobsL">${node(0)}${icon('right')}<div>${node(1)}${node(2)}</div>${icon('right')}${node(3)}${icon('right')}${node(4)}</div></div>` +
          bar(s.done.filter(Boolean).length * 20),
        chip(s.done.filter(Boolean).length + ' / 5', 'neutral'),
      ) +
      boxL(
        stagesL[i],
        txt('Зависит от', depL[i].map((k) => stagesL[k]).join(', ') || '—') +
          txt('Попыток', s.attempts[i]) +
          `<pre class="logL">${['Компиляция завершена · 41 с', s.done[i] ? 'Повторная проверка · 64 из 64 успешно' : '63 из 64 · время ожидания стенда истекло', 'Ошибок нет · 11 с', s.done[i] ? 'Архив собран · 28 МБ' : ready(i) ? 'Проверки пройдены' : 'Не все проверки пройдены', s.done[i] ? 'Версия готова к выпуску' : ready(i) ? 'Архив готов к выпуску' : 'Ожидание упаковки'][i]}</pre>`,
        act('run', i === 1 ? 'Повторить' : 'Выполнить', 'play', '', !ready(i) || s.done[i]),
      )
    )
  }
  labActions.PipelineMonitor = (s, a, v) => {
    if (a === 'select') s.id = +v
    else if (!s.done[s.id] && depL[s.id].every((i) => s.done[i])) {
      s.done[s.id] = true
      s.attempts[s.id]++
      if (s.id < 4) s.id = Math.max(s.id + 1, 3)
    }
  }
  const paperL = [
    'Заказы до 15:00 передаются в службу доставки в тот же рабочий день.',
    'Доставка по городу занимает два дня. Уведомление придёт на указанный номер.',
    'Если адрес изменился, свяжитесь с диспетчером до передачи груза курьеру.',
  ]
  factories.DocumentReview = () => ({
    id: 1,
    done: [true, false, false],
    notes: [['Время согласовано.'], ['Уточните, считаются ли выходные.'], ['Добавьте контакт диспетчера.']],
    approved: false,
    drafts: ['', '', ''],
  })
  renderers.DocumentReview = (s) => {
    const i = s.id,
      count = s.done.filter((v) => !v).length
    return (
      lineL(
        rowL(
          chip('Редакция 3', 'neutral', 'article'),
          s.approved ? chip('Согласовано') : chip('Открыто · ' + count, 'warn'),
        ),
        act('approveL', 'Согласовать', 'approval', '', !!count || s.approved),
      ) +
      `<div class="labSplit">${boxL(
        'Условия доставки',
        drawAll(paperL, (p, k) =>
          pressL(
            'section:' + k,
            lineL(
              '<b>' + ['01. Сборка', '02. Сроки', '03. Адрес'][k] + '</b>',
              icon(s.done[k] ? 'check' : 'comment'),
            ) + p,
            s.id === k,
            'docL',
          ),
        ),
      )}${boxL('Обсуждение · ' + (i + 1), drawAll(s.notes[i], (t, j) => `<div class="labQuote"><small>${j ? 'Вы' : 'Анна'}</small><div>${esc(t)}</div></div>`) + `<textarea id="noteL" rows="3" maxlength="400" placeholder="Ответить на замечание" aria-label="Комментарий" ${s.approved ? 'disabled' : ''}>${esc(s.drafts[i])}</textarea>` + rowL(act('resolve', s.done[i] ? 'Переоткрыть' : 'Решено', 'check', 'plain', s.approved), act('post', 'Ответить', 'comment', '', s.approved)), s.done[i] ? chip('Решено') : chip('Открыто', 'warn'))}</div>`
    )
  }
  labActions.DocumentReview = (s, a, v) => {
    if (a === 'section') s.id = +v
    if (s.approved) return
    if (a === 'post') {
      const str = q('#noteL').value.trim()
      if (!str) {
        notify('Введите комментарий', false)
        return false
      }
      s.notes[s.id].push(str)
      s.drafts[s.id] = ''
      s.done[s.id] = false
    }
    if (a === 'resolve') s.done[s.id] = !s.done[s.id]
    if (a === 'approveL' && s.done.every(Boolean)) s.approved = true
  }
  const goodsL = [
    ['Кабель DAC', 'cable', 2400, 12, 1],
    ['Модуль SFP', 'fibre', 4200, 3, 1],
    ['Накопитель', 'ssd', 7650, 2, 2],
    ['Кассета 2U', 'drive', 1800, 0, 2],
    ['Патч-корд', 'port', 480, 25, 1],
    ['Шасси', 'rack', 15600, 1, 2],
  ]
  const cashL = (v) => v.toLocaleString('ru-RU') + ' ₽'
  factories.Storefront = () => ({ type: 0, cart: [1, 0, 0, 0, 0, 0] })
  renderers.Storefront = (s) => {
    const total = s.cart.reduce((a, b, i) => a + b * goodsL[i][2], 0)
    const goods = drawAll(goodsL, ([name, ic, price, count, k], i) =>
      s.type && k !== s.type
        ? ''
        : `<article class="goodsL"><div>${icon(ic)}</div>${lineL('<b>' + name + '</b>', '<small>' + count + ' шт.</small>')}${lineL(cashL(price), act('add:' + i, '', 'plus', 'tiny', count <= s.cart[i], `aria-label="Добавить ${name}"`))}</article>`,
    )
    const cart = drawAll(s.cart, (q, i) =>
      !q
        ? ''
        : `<div class="labStack">${txt(goodsL[i][0], cashL(q * goodsL[i][2]))}${rowL(act('subtract:' + i, '', 'minus', 'plain tiny', false, `aria-label="Убрать ${goodsL[i][0]}"`), q + ' шт.', act('add:' + i, '', 'plus', 'plain tiny', q >= goodsL[i][3], `aria-label="Ещё ${goodsL[i][0]}"`))}</div>`,
    )
    return (
      tabsL('type', ['Всё · 6', 'Сеть · 3', 'Хранение · 3'], s.type) +
      `<div class="labSplit wideL"><div class="goodsGrid">${goods}</div>${boxL('Мой комплект', (cart || 'Выберите товары') + '<div class="ruleL"></div>' + txt('Итого', cashL(total)) + act('download', 'Скачать состав', 'download', '', !total), icon('cart'))}</div>`
    )
  }
  labActions.Storefront = (s, a, v) => {
    if (a === 'type') s.type = +v
    if (a === 'add' && s.cart[v] < goodsL[v][3]) s.cart[v]++
    if (a === 'subtract' && s.cart[v]) s.cart[v]--
    if (a === 'download') {
      saveAs(
        asJSON({
          currency: 'RUB',
          items: goodsL.map(([name, _, price], i) => ({ name, price, qty: s.cart[i] })).filter((g) => g.qty),
        }),
        'kit.json',
      )
      return false
    }
  }
  const incidentL = [
    [0, 'Штатная работа', 'Очередь в пределах базовой нагрузки.'],
    [6, 'Рост задержки', 'Началась фоновая синхронизация.'],
    [11, 'Превышен порог', 'Задержка выше 80 мс, отмечен пик.'],
    [18, 'Нагрузка снижена', 'Очередь убывает после переноса задачи.'],
    [26, 'Восстановление', 'Значения вернулись в обычный диапазон.'],
  ]
  const seriesL = [
    12, 13, 16, 14, 13, 14, 33, 45, 46, 61, 73, 91, 103, 95, 98, 91, 93, 89, 72, 65, 58, 50, 45, 38, 33, 30,
    17, 14, 12, 16, 13,
  ]
  const momentL = (m) => '12:' + num2(m)
  factories.IncidentReview = () => ({ point: 11, ack: false, closed: false })
  renderers.IncidentReview = (s) => {
    const k = incidentL.filter((x) => x[0] <= s.point).length - 1,
      active = incidentL[k],
      x = 10 + s.point * 10
    const graph = svgGraph(
      baseGrid() +
        pathD('M10 28H310', 'var(--warnP)', 1, 'none', 'stroke-dasharray="4 4"') +
        pathD(
          seriesL.map((v, i) => (i ? 'L' : 'M') + (10 + i * 10) + ' ' + (108 - v)).join(' '),
          'var(--hi)',
          2,
        ) +
        pathD('M' + x + ' 4V108', 'var(--muted)', 1) +
        cir(x, 108 - seriesL[s.point], 4, 'var(--hi)') +
        words('12:00', 6, 124, 'start') +
        words('12:15', 160, 124) +
        words('12:30', 314, 124, 'end'),
      'Задержка за 30 минут',
    )
    return (
      lineL(
        rowL(
          '<b>INC-142</b>',
          s.closed ? chip('Закрыт') : s.ack ? chip('Принят', 'neutral') : chip('Открыт', 'warn'),
        ),
        rowL(
          act('ack', 'Принять', 'check', 'plain', s.ack),
          act('close', 'Закрыть инцидент', 'approval', '', !s.ack || s.closed || k !== 4),
        ),
      ) +
      `<div class="labSplit wideL">${boxL(
        'Задержка p99',
        statL(
          cell('Курсор', momentL(s.point)),
          cell('Отклик', seriesL[s.point] + ' мс'),
          cell('Порог', '80 мс'),
        ) +
          graph +
          `<input type="range" min="0" max="30" value="${s.point}" data-lab-range aria-label="Минута инцидента">` +
          tape([
            ['Норма', 6, colors[1]],
            ['Рост', 5, colors[2]],
            ['Пик', 7, 'var(--badP)'],
            ['Спад', 8, colors[0]],
            ['Норма', 4, colors[1]],
          ]),
      )}${boxL('Ход событий', drawAll(incidentL, ([m, label], j) => pressL('point:' + m, rowL(momentL(m), label), j === k, 'docL')) + `<div class="labQuote">${active[2]}</div><small>Для закрытия примите сигнал и проверьте восстановление.</small>`)}</div>`
    )
  }
  labActions.IncidentReview = (s, a, v) => {
    if (a === 'point') s.point = +v
    if (a === 'ack') s.ack = true
    if (a === 'close' && s.ack && s.point >= 26) s.closed = true
  }
  const panelNamesL = ['Чтение', 'Запись', 'Ёмкость', 'Состояние узлов']
  const panelIconsL = ['line-chart', 'wave', 'donut', 'server']
  factories.DashboardStudio = () => ({
    ...historyL(),
    values: panelNamesL.map((title, k) => ({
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
  function viewDashL(s, p) {
    const { k, color, mode } = p,
      opt = {
        ...trendOpts('SharedCursor', k ? 'b' : 'a', !p.tall),
        minutes: [15, 60, 360][s.period],
        accent: color,
      }
    if (k < 2)
      return mode
        ? svgGraph(
            drawAll((k ? fixedWrite : fixedRead).slice(0, 32), (v, i) =>
              rect(2 + i * 10, 74 - v * 0.7, 7, v * 0.7, color),
            ),
            k ? 'Запись' : 'Чтение',
            76,
          )
        : plot('SharedCursor', opt)
    if (k === 2)
      return mode
        ? statL(cell('Данные', '66 ТБ'), cell('Резерв', '18 ТБ'), cell('Доступно', '12 ТБ'))
        : ring(true)
    return mode
      ? statL(cell('Доступно', '2 / 2', 'узла'))
      : ['A', 'B'].map((l, i) => txt('Узел ' + l, chip('Доступен')) + bar(i ? 53 : 74, color)).join('')
  }
  function exportLayoutL(s) {
    return { periodMinutes: [15, 60, 360][s.period], panels: s.values, version: 1 }
  }
  renderers.DashboardStudio = (s) => {
    const hidden = s.values.filter((v) => v.hidden)
    return (
      lineL(
        rowL(
          tabsL('period', ['15 мин', '1 ч', '6 ч'], s.period),
          act('zoomreset', 'Сброс масштаба', 'zoom-out', 'plain'),
        ),
        rowL(controlsL(s), act('json', 'JSON', 'download', '')),
      ) +
      `<div class="dashL">${drawAll(s.values, (p, i) =>
        p.hidden
          ? ''
          : `<section class="labBox ${p.wide ? 'wide' : ''} ${p.tall ? 'tall' : ''}" data-dest="${i}"><div class="dashHead" draggable="true" data-move="${i}">${rowL(icon('grip'), '<b>' + esc(p.title) + '</b>')}${rowL(
              ...[
                ['swap', 'Выше'],
                ['expand', 'Ширина'],
                ['maximize', 'Высота'],
                ['sliders', 'Настроить'],
                ['eye-off', 'Скрыть'],
              ].map(([ic, t], j) =>
                act(
                  ['up', 'wide', 'tall', 'edit', 'hide'][j] + ':' + i,
                  '',
                  ic,
                  'tiny ghost',
                  false,
                  `title="${t}" aria-label="${t} · ${esc(p.title)}"`,
                ),
              ),
            )}</div><div class="dashBody">${viewDashL(s, p)}</div>${lineL('<small>' + ['тыс. IOPS', 'тыс. IOPS', 'Вместимость', 'Загрузка CPU'][p.k] + '</small>', '<small>' + ['15 мин', '1 ч', '6 ч'][s.period] + '</small>')}</section>`,
      )}</div>` +
      (hidden.length
        ? rowL('Вернуть', ...hidden.map((p) => act('show:' + s.values.indexOf(p), esc(p.title), 'plus')))
        : '') +
      '<small>Выделите интервал на линии. Двойной щелчок вернёт исходный масштаб. Переносите панели за заголовки.</small>'
    )
  }
  labActions.DashboardStudio = (s, a, v, w) => {
    const i = +v,
      p = s.values[i]
    if (a === 'period') s.period = i
    else if (a === 'undo' || a === 'redo') travelL(s, a)
    else if (a === 'json') {
      saveAs(asJSON(exportLayoutL(s)), 'dashboard.json')
      return false
    } else if (a === 'zoomreset') {
      const plot = q('#labRoot .plot')
      if (plot) zoomStage(plot)
      return false
    } else if (a === 'edit') {
      openDialog(
        'Параметры панели',
        `<div class="labStack"><label>Заголовок<input id="pTitle" value="${esc(p.title)}" maxlength="36"></label><label>Вид<select id="pType">${drawAll(p.k < 2 ? ['Линия', 'Столбцы'] : p.k === 2 ? ['Кольцо', 'Числа'] : ['Список', 'Сводка'], (x, j) => `<option ${p.mode === j ? 'selected' : ''}>${x}</option>`)}</select></label>${p.k === 2 ? '' : `<label>Акцент<input type="color" value="${p.color}" id="pAccent"></label>`}${act('panel:' + i, 'Применить', 'check', '')}</div>`,
      )
      return false
    } else if (a === 'panel') {
      mutateL(s, (arr) =>
        Object.assign(arr[i], {
          title: q('#pTitle').value.trim() || panelNamesL[p.k],
          mode: q('#pType').selectedIndex,
          color: q('#pAccent')?.value || p.color,
        }),
      )
      popup.close()
    } else if (a === 'move' || a === 'up') {
      if (a === 'move' && i === +w) return false
      mutateL(s, (arr) => {
        let j = a === 'move' ? +w : i - 1
        while (a === 'up' && j >= 0 && arr[j].hidden) j--
        if (j < 0) j = arr.length - 1
        ;[arr[i], arr[j]] = [arr[j], arr[i]]
      })
    } else
      mutateL(s, (arr) => {
        if (a === 'hide' || a === 'show') arr[i].hidden = a === 'hide'
        else if (a === 'wide' || a === 'tall') arr[i][a] = !arr[i][a]
      })
  }

  const profileDefault = () => ({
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
  const okProfile = (p) =>
    p &&
    [0, 1].includes(p.id) &&
    Array.isArray(p.items) &&
    p.items.length === 2 &&
    p.items.every(
      (v) =>
        v &&
        Object.hasOwn(styles, v.style) &&
        Object.hasOwn(themes, v.theme) &&
        typeof v.accent === 'string' &&
        /^#[a-f0-9]{6}$/i.test(v.accent) &&
        [12, 14, 16, 18, 20].includes(v.size) &&
        [0, 4, 8, 12, 18, 24].includes(v.radius) &&
        [20, 24, 32, 40, 48, 56, 64].includes(v.height) &&
        typeof v.locked === 'boolean' &&
        typeof v.detail === 'boolean' &&
        typeof v.keys === 'string' &&
        v.keys.length < 64,
    )

  factories.WorkspaceStudio = profileDefault
  const selectL = (label, key, opts, selected) =>
    `<label>${label}<select data-prof="${key}">${Object.entries(opts)
      .map(([v, n]) => `<option value="${v}" ${String(selected) === v ? 'selected' : ''}>${n}</option>`)
      .join('')}</select></label>`
  const pxL = (arr) => Object.fromEntries(arr.map((v) => [v, v + ' px']))
  renderers.WorkspaceStudio = (s) => {
    const p = s.items[s.id],
      t = pick(p.style, p.theme).tokens.color,
      col = p.locked ? t.accent : p.accent
    return (
      lineL(
        tabsL('id', ['Оператор', 'Редактор'], s.id),
        rowL(
          act('exportp', 'JSON', 'download'),
          `<label class="uBtn plain inputFile">${icon('upload')}Импорт<input type="file" id="profFile" accept=".json"></label>`,
          act('savep', 'Сохранить', 'save', ''),
        ),
      ) +
      `<div class="labSplit">${boxL('Настройки', `<div class="profL">${selectL('Стиль', 'style', Object.fromEntries(Object.entries(styles).map(([k, v]) => [k, v.name])), p.style)}${selectL('Тема', 'theme', themes, p.theme)}${selectL('Текст', 'size', pxL([12, 14, 16, 18, 20]), p.size)}${selectL('Радиус', 'radius', pxL([0, 4, 8, 12, 18, 24]), p.radius)}${selectL('Высота', 'height', pxL([20, 24, 32, 40, 48, 56, 64]), p.height)}<label>Акцент<input type="color" value="${col}" data-prof="accent" ${p.locked ? 'disabled' : ''}></label><label>HEX<input data-prof="accent" value="${col}" maxlength="7" ${p.locked ? 'disabled' : ''}></label><label>Поиск<input value="${esc(p.keys)}" data-shortcut id="profKeys" readonly></label></div>` + toggle('Запретить свой акцент', p.locked, 'switch', 'data-prof="locked"') + toggle('Показать метрики', p.detail, 'switch', 'data-prof="detail"'))}
 <div class="previewL" style="background:${t.canvas};color:${t.text};font-size:${p.size}px;font-family:${p.style === 'material' || p.style === 'premium' ? 'var(--mont)' : 'var(--plex)'}"><div style="background:${t.surface};border-radius:${p.radius}px">${lineL('<b>Мои проекты</b>', icon('folder'))}${txt('Быстрый поиск', esc(p.keys))}${p.detail ? txt('Память', '42 %') + bar(42, col) : ''}<div style="border-radius:${p.radius}px;background:${col};color:${ink(col)};height:${p.height}px;line-height:${p.height}px;text-align:center;font-size:${Math.min(p.size, p.height * 0.62)}px">Создать проект</div></div></div></div>`
    )
  }
  labActions.WorkspaceStudio = (s, a, v) => {
    if (a === 'id') s.id = +v
    if (a === 'savep') events.current.onChange?.(structuredClone(s))
    if (a === 'exportp') saveAs(asJSON(s), 'workspaces.json')
  }
  listen(scope, 'change', async (e) => {
    const el = e.target,
      s = labs.WorkspaceStudio
    if (el.dataset.prof) {
      const k = el.dataset.prof,
        p = snapL(s)
      p.items[p.id][k] =
        el.type === 'checkbox' ? el.checked : ['height', 'size', 'radius'].includes(k) ? +el.value : el.value
      if (okProfile(p)) labs.WorkspaceStudio = p
      else notify('Некорректное значение', false)
      refreshLab()
    }
    if (el.id === 'profFile' && el.files[0]) {
      try {
        if (el.files[0].size > 16000) throw Error()
        const v = JSON.parse(await el.files[0].text())
        if (!okProfile(v)) throw Error()
        labs.WorkspaceStudio = {
          id: v.id,
          items: v.items.map((p) =>
            Object.fromEntries(Object.keys(profileDefault().items[0]).map((k) => [k, p[k]])),
          ),
        }
        refreshLab()
        notify('Профили загружены')
      } catch {
        notify('Некорректный файл профилей', false)
        el.value = ''
      }
    }
  })
  listen(scope, 'input', (e) => {
    if (e.target.id === 'noteL') {
      const s = labs.DocumentReview
      s.drafts[s.id] = e.target.value
    }
    if (e.target.hasAttribute('data-lab-range')) {
      const s = labs.IncidentReview
      s.point = +e.target.value
      const outer = q('#labRoot'),
        fragment = root.ownerDocument.createElement('div')
      fragment.innerHTML = renderers.IncidentReview(s)
      const newer = fragment.querySelectorAll('.labBox'),
        old = outer.querySelectorAll('.labBox')
      old[0].querySelector('.statList').replaceWith(newer[0].querySelector('.statList'))
      old[0].querySelector('.uGraph').replaceWith(newer[0].querySelector('.uGraph'))
      old[1].replaceWith(newer[1])
      outer.firstElementChild.replaceWith(fragment.firstElementChild)
    }
  })
  let grabL = null,
    swipeL
  listen(scope, 'dragstart', (e) => {
    const el = e.target.closest('[data-move]')
    if (el) {
      grabL = el.dataset.move
      e.dataTransfer.setData('text/plain', grabL)
      el.classList.add('movingL')
    }
  })
  listen(scope, 'dragover', (e) => {
    const el = e.target.closest('[data-dest]')
    if (el && grabL != null) {
      e.preventDefault()
      scope.querySelectorAll('.dropL').forEach((n) => n.classList.remove('dropL'))
      el.classList.add('dropL')
    }
  })
  function endL() {
    grabL = null
    scope.querySelectorAll('.dropL,.movingL').forEach((n) => n.classList.remove('dropL', 'movingL'))
  }
  listen(scope, 'drop', (e) => {
    const el = e.target.closest('[data-dest]')
    if (el && grabL != null) {
      e.preventDefault()
      doLab('move:' + grabL + ':' + el.dataset.dest)
      endL()
    }
  })
  listen(scope, 'dragend', endL)
  listen(
    scope,
    'touchstart',
    (e) => {
      let el = e.target.closest('.queueL [data-move]')
      swipeL = el
        ? [e.touches[0].clientX, e.touches[0].clientY, el.dataset.move, +el.parentNode.dataset.dest]
        : null
    },
    { passive: true },
  )
  listen(
    scope,
    'touchend',
    (e) => {
      if (!swipeL) return
      let [x, y, v, w] = swipeL,
        dx = e.changedTouches[0].clientX - x
      swipeL = null
      if (Math.abs(dx) > 60 && Math.abs(e.changedTouches[0].clientY - y) < 36)
        doLab('move:' + v + ':' + (w + Math.sign(dx)))
    },
    { passive: true },
  )
  listen(scope, 'keydown', (e) => {
    if (e.target.id === 'profKeys') {
      const s = labs.WorkspaceStudio
      s.items[s.id].keys = e.target.value
      return
    }
    if (!q('#labRoot') || popup.open || drawer.open || e.target.matches('input,textarea,select')) return
    const n = specName()
    if (['DashboardStudio', 'ServiceBoard'].includes(n) && (e.ctrlKey || e.metaKey) && e.code === 'KeyZ') {
      e.preventDefault()
      doLab(e.shiftKey ? 'redo' : 'undo')
    }
    if (n === 'EquipmentMap' && e.target.closest('.chassisL') && e.key.startsWith('Arrow')) {
      e.preventDefault()
      let col = getComputedStyle(q('.chassisL')).gridTemplateColumns.split(' ').length
      const j =
        +e.target.dataset.lab.split(':')[1] +
        ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -col, ArrowDown: col }[e.key] || 0)
      if (j >= 0 && j < 24) doLab('slot:' + j)
    }
  })

  const domainLinks = () =>
    `<div class="domainLinks">${each(groups, (k, g) => (g.scenario ? `<a href="${linkTo('group-' + k)}">${icon(g.icon)}${g.name}</a>` : ''))}</div>`
  const sectorLink = (n) =>
    `<a class="sectorLink" href="${linkTo('item-' + n)}">${rowL(icon(products[n].icon), '<b>' + products[n].title + '</b>')}${rowL('Открыть сценарий', icon('right'))}</a>`
  const labLink = (n, txt, ic = 'right') =>
    `<a class="uBtn" href="${linkTo('item-' + n)}">${txt}${icon(ic)}</a>`
  const appsD = ['Файлы', 'Нагрузка', 'События'],
    appGlyphs = ['folder', 'cpu', 'bell']
  const funnelD = (labels, counts) =>
    drawAll(
      counts,
      (v, i) =>
        `<div class="funnelD"><small>${labels[i]}</small><div style="width:${Math.max(14, (v * 100) / Math.max(1, ...counts))}%;opacity:${1 - i * 0.1}">${v}</div></div>`,
    )
  const stripD = () =>
    `<div class="stripD" role="img" aria-label="30 дней. Сбой в день 9, нет данных в день 21">${drawAll(range(30), (i) => `<i title="День ${i + 1} · ${i === 8 ? 'сбой' : i === 20 ? 'нет данных' : 'доступен'}" style="background:${i === 8 ? 'var(--badP)' : i === 20 ? 'var(--line)' : 'var(--goodP)'}"></i>`)}</div>`
  const thermometerD = (v) =>
    `<div class="dialD" style="--sweep:${(v - 16) * 22.5}deg"><strong>${v}°</strong></div>`
  const figureD = (ic, txt = '') => `<div class="figD">${icon(ic)}${txt}</div>`
  const logoD = () => `<b class="brandD">${icon('compass')}Север</b>`
  const gainsD = () =>
    `<div class="gainsD">${drawAll(['shield', 'bolt', 'replica'], (ic, i) => cell(['Доступ', 'Синхронизация', 'Копии'][i], ['По ролям', 'Сразу', '30 дней'][i], '', ic))}</div>`
  const uptimeD = () =>
    lineL('Доступность', chip('30 дней', 'neutral')) +
    stripD() +
    legend(['В сети', 'Сбой', 'Нет данных'], ['var(--goodP)', 'var(--badP)', 'var(--line)'])
  const fixedProcesses = () =>
    utable(
      ['Процесс', 'PID', 'CPU', 'МБ'],
      [
        ['Shell', 124, '2 %', 183],
        ['Index', 805, '17 %', 612],
        ['Sync', 943, '4 %', 87],
      ],
    )
  const sectorPreview = (n) =>
    ({
      DesktopShell: () =>
        `<div class="deskD mini">${rowL(...appGlyphs.map(icon))}${lineL('Работа', icon('wifi'), '12:45')}</div>`,
      SalesDesk: () => funnelD(['Заявки', 'КП', 'Договор', 'Сделка'], [48, 26, 14, 6]),
      AlertConsole: () => uptimeD(),
      KnowledgeSite: () => logoD() + figureD('network', 'Сети без простоев'),
      LaunchPage: () => `<div class="heroD mini"><b>Облако<br>для команды</b>${base.art}</div>`,
      SmartHome: () => lineL(thermometerD(22), rowL(icon('lamp'), icon('curtains'), icon('socket'))),
      CheckoutFlow: () => fragment('ProductPrice') + txt('Доставка', '350 ₽'),
    })[n]()
  const localD = (val, txt, ico = '', active = false, off = false, extra = '') =>
    `<button type="button" class="localD" data-local="${val}" aria-pressed="${active}" ${off ? 'disabled' : ''} ${extra}>${ico ? icon(ico) : ''}${txt}</button>`
  const choiceD = (labels, i, disabled = -1) =>
    rowL(...labels.map((v, k) => localD(k, v, '', k === i, k === disabled)))
  const scaleD = (name, v, suffix = '', min = 0, max = 100, extra = '') =>
    `<label class="scaleD">${name} <output>${v}${suffix}</output><input type="range" min="${min}" max="${max}" value="${v}" data-suffix="${suffix}" ${extra}></label>`
  const smartStateD = (title, on) => lineL(title, localD(+!on, on ? 'Вкл.' : 'Выкл.', 'power', !!on))
  const faqD = () =>
    `<details><summary>Как перенести файлы?</summary>Перетащите папку в область загрузки.</details><details><summary>Как пригласить коллег?</summary>Откройте настройки доступа и выберите роль.</details>`
  const promotion = props.promotion
  const code = promotion?.code.trim() ?? ''
  const percent = promotion?.percent ?? 0
  const hasPromotion = code.length > 0 && code.length <= 24 && percent >= 0 && percent <= 100
  const matchesCode = (value) => hasPromotion && value.trim().toUpperCase() === code.toUpperCase()
  const couponState = { promo: false, bad: false }
  const leadState = { email: '' }
  const couponD = () =>
    `<form class="formD" data-formd="code"><input aria-label="Промокод" placeholder="Введите код" maxlength="24" required><button class="uBtn plain">Проверить</button><output></output></form>`
  const mailD = () =>
    `<form class="formD" data-formd="mail"><input aria-label="Почта" type="email" placeholder="name@example.org" required><button class="uBtn">Запросить</button><output></output></form>`
  const monitorListD = ['API · 82 %', 'БД · 210 мс', 'Сборщик · нет данных']
  const homeRooms = ['Гостиная', 'Кухня', 'Спальня'],
    homePics = ['sofa', 'kitchen', 'bed']
  function domainWidget(n, x = null) {
    const v = x ?? 0,
      product = products[n],
      jump = (label) => labLink(product.relatedScenario, label)
    let h = ''
    switch (n) {
      case 'WindowFrame':
        h = `<div class="windowD">${lineL(rowL(icon('folder'), 'Файлы'), rowL(localD(v === 1 ? 0 : 1, '', 'minus', v === 1, false, 'aria-label="Свернуть"'), localD(v === 2 ? 0 : 2, '', 'maximize', v === 2, false, 'aria-label="Развернуть"')))}${v === 1 ? '' : txt('Проекты', '8 файлов') + (v === 2 ? txt('Архивы', '3 файла') : '')}</div>`
        break
      case 'Taskbar':
        h = rowL(
          ...appsD.map((m, i) =>
            localD(
              i,
              appGlyphs[i] === appGlyphs[v] ? m : '',
              appGlyphs[i],
              v === i,
              false,
              `aria-label="${m}"`,
            ),
          ),
          icon('wifi'),
          '12:45',
        )
        break
      case 'AppLauncher':
        h =
          `<div class="launchD">${drawAll([...appsD, 'Настройки'], (m, i) => localD(i, m, [...appGlyphs, 'settings'][i], v === i))}</div>` +
          txt('Выбрано', [...appsD, 'Настройки'][v])
        break
      case 'SystemTray':
        h = rowL(chip('Сеть', 'good', 'wifi'), icon('speaker'), icon('battery'), '82 %', '12:45')
        break
      case 'QuickSettings':
        h = toggle('Wi-Fi') + scaleD('Яркость', 70, '%')
        break
      case 'FileBrowser':
        h =
          rowL(icon('folder'), 'Проекты', icon('right'), ['Отчёт', 'Сборка', 'Архив'][v]) +
          choiceD(['Отчёт', 'Сборка', 'Архив'], v) +
          txt('Размер', ['48 КБ', '3 МБ', '16 МБ'][v])
        break
      case 'ProcessList':
        h = fixedProcesses()
        break
      case 'NotificationCenter':
        h =
          lineL('Обновление готово', chip(v ? 'Прочитано' : 'Новое', v ? 'neutral' : 'good')) +
          txt('12:45', 'Установка отложена') +
          localD(1, 'Прочитать', 'check', !!v, !!v)
        break
      case 'SnapLayout':
        h =
          `<div class="snapD" style="grid-template-columns:${['1fr 1fr', '2fr 1fr', '1fr 2fr'][v]}"><div>A</div><div>B</div></div>` +
          choiceD(['½ + ½', '⅔ + ⅓', '⅓ + ⅔'], v)
        break
      case 'DesktopSwitcher':
        h = choiceD(['Работа', 'Личное'], v) + figureD(v ? 'image' : 'folder', v ? 'Галерея' : 'Документы')
        break
      case 'LeadCard':
        h = lineL(rowL(icon('target-user'), '<b>Олег</b>'), chip('Новый')) + txt('Канал', 'Форма на сайте')
        break
      case 'ContactCard':
        h =
          rowL('<span class="avatar" style="--av:var(--hi)">ИВ</span>', 'Ирина Волкова') +
          txt('Закупки', localD(+!v, v ? 'Скрыть' : 'Почта', 'mail', !!v)) +
          (v ? 'irina@example.org' : '')
        break
      case 'CompanyProfile':
        h =
          rowL(icon('building'), '<b>Кварц</b>', chip('B2B', 'neutral')) +
          txt('Ответственный', 'Павел') +
          txt('В работе', '3 сделки')
        break
      case 'DealCard':
        h = txt('Поставка', chip('КП', 'neutral')) + lineL('<strong>420 000 ₽</strong>', jump('Открыть'))
        break
      case 'SalesFunnel':
        h = funnelD(['Заявки', 'КП', 'Договор', 'Сделка'], [48, 26, 14, 6])
        break
      case 'StageRail':
        h = choiceD(['Заявка', 'КП', 'Договор'], v) + bar(((v + 1) * 100) / 3)
        break
      case 'TouchpointLog':
        h =
          txt(rowL(icon('call'), '10:00'), 'Обсудили цену') +
          txt(rowL(icon('mail'), '12:20'), 'КП отправлено')
        break
      case 'NextAction':
        h =
          ticketL(306, 'Встреча · завтра в 11:00', 'Анна', v ? 'Готово' : 'План', !v) +
          localD(+!v, v ? 'Отменить' : 'Завершить', 'check', !!v)
        break
      case 'LeadScore':
        h = txt('Интерес', '78 / 100') + bar(78) + rowL(chip('Запрос КП'), chip('Повторный визит', 'neutral'))
        break
      case 'DuplicateReview':
        h =
          txt('Общая почта', 'a@example.org') +
          choiceD(['Анна И.', 'Анна Иванова'], v) +
          txt('Приоритет', 'Запись №' + (v + 1))
        break
      case 'AlertInbox':
        h = drawAll(monitorListD, (m, k) =>
          lineL(chip(['P2', 'P1', '?'][k], ['warn', 'bad', 'neutral'][k]), localD(k, m, '', k === v)),
        )
        break
      case 'SloBudget':
        h = txt('SLO 99,9 %', '30 дней') + bar(65, colors[1]) + txt('Осталось', '28,08 из 43,2 мин')
        break
      case 'UptimeStrip':
        h = uptimeD()
        break
      case 'ServiceMap':
        h =
          rowL(chip('Шлюз'), icon('right'), chip('API', 'warn'), icon('right'), chip('БД', 'bad')) +
          txt('Ответ БД', '210 мс')
        break
      case 'TraceWaterfall':
        h = drawAll(
          [
            ['Запрос', 0, 218],
            ['API', 8, 184],
            ['SQL', 22, 110],
            ['Кеш', 28, 24],
          ],
          ([label, l, d]) =>
            `<div class="spanD"><span>${label}</span><div><i style="margin-left:${l / 2.18}%;width:${d / 2.18}%"></i></div>${d} мс</div>`,
        )
        break
      case 'MetricQuery':
        h =
          choiceD(['avg', 'p95', 'p99'], x ?? 2) +
          `<code>${['avg', 'p95', 'p99'][x ?? 2]}(api.duration_ms)</code>`
        break
      case 'SilenceRule':
        h =
          txt('API · 30 мин', chip(v ? 'Пауза' : 'Активно', v ? 'warn' : 'good')) +
          localD(+!v, v ? 'Возобновить' : 'На паузу', 'bell', !!v)
        break
      case 'OnCallRoster':
        h = txt('09–21 · МСК', 'Анна') + txt('Резерв', 'Михаил') + bar(52)
        break
      case 'ThresholdBand':
        h =
          txt('CPU · 82 %', chip('Высокая', 'warn')) +
          '<div class="bandD">' +
          tape([
            ['Норма, п.п.', 70, colors[1]],
            ['Высокая', 20, 'var(--warnP)'],
            ['Риск', 10, 'var(--badP)'],
          ]) +
          '</div>' +
          txt('Пороги', '70 % и 90 %')
        break
      case 'DataFreshness':
        h =
          txt('Узел 03', chip('Устарело', 'warn', 'clock')) +
          txt('Последний замер', '4 мин назад') +
          txt('Допуск', '1 мин')
        break
      case 'SiteHeader':
        h = lineL(logoD(), jump('Журнал'))
        break
      case 'MegaMenu':
        h = localD(+!v, 'Ресурсы', 'menu', !v) + (!v ? rowL(jump('Статьи'), jump('Помощь')) : '')
        break
      case 'ArticleCard':
        h = figureD('network', 'Инженерия · 4 мин') + lineL('<b>Сети без простоев</b>', jump('Читать'))
        break
      case 'PageContents':
        h =
          choiceD(['Введение', 'Расчёт', 'Итог'], v) +
          ['Объём данных', 'Пиковая нагрузка', 'Запас ёмкости'][v]
        break
      case 'SiteSearch':
        h = `<form class="formD" data-formd="search"><input aria-label="Поиск по статьям" placeholder="Сети"><button class="uBtn">Найти</button><output></output></form>`
        break
      case 'LanguageMenu':
        h = choiceD(['Русский', 'English'], v) + ['Мои проекты', 'My projects'][v]
        break
      case 'MediaCarousel':
        h =
          figureD(['image', 'map', 'cloud'][v]) +
          lineL(localD((v + 2) % 3, 'Назад', 'left'), v + 1 + ' / 3', localD((v + 1) % 3, 'Далее', 'right'))
        break
      case 'CookiePreferences':
        h = toggle('Необходимые', true, 'switch', 'disabled') + toggle('Аналитика', false)
        break
      case 'SiteFooter':
        h =
          lineL(logoD(), '© 2026') +
          rowL('О журнале', 'Архив', 'Контакты') +
          '<small>hello@example.org</small>'
        break
      case 'ReadingProgress':
        h = txt('Сети без простоев', '65 %') + bar(65) + '<small>Осталось около 2 мин</small>'
        break
      case 'HeroSection':
        h = sectorPreview('LaunchPage') + jump('Выбрать тариф')
        break
      case 'FeatureGrid':
        h = gainsD()
        break
      case 'BentoFeature':
        h = `<div class="bentoD">${figureD('cloud') + cell('Доступность', '99,9 %') + cell('Объём', '1 ТБ')}</div>`
        break
      case 'PricingCard':
        h = txt('Команда', '990 ₽ / мес.') + rowL(chip('10 мест'), chip('1 ТБ', 'neutral')) + jump('К планам')
        break
      case 'BillingCycle':
        h = choiceD(['Месяц', 'Год'], v) + txt(v ? 'Оплата за год' : 'За месяц', v ? '9 900 ₽' : '990 ₽')
        break
      case 'PlanComparison':
        h = utable(
          ['Тариф', 'Места', 'Место на диске'],
          [
            ['Базовый', 1, '100 ГБ'],
            ['Команда', 10, '1 ТБ'],
          ],
        )
        break
      case 'Testimonial':
        h =
          '<div class="labQuote">«Весь проект теперь лежит в одном месте»</div>' +
          txt('Отзыв', 'Дизайнер')
        break
      case 'FaqList':
        h = faqD()
        break
      case 'LeadForm':
        h = mailD()
        break
      case 'CallToAction':
        h = '<b>14 дней доступа</b><small>Без банковской карты</small>' + jump('Попробовать')
        break
      case 'RoomCard':
        h = statL(cell('Гостиная', '22 °C', 'Включено 2 устройства', 'sofa'))
        break
      case 'FloorPlan':
        h = `<div class="floorD">${drawAll(homeRooms, (m, i) => localD(i, m, homePics[i], i === v))}</div>`
        break
      case 'LightControl':
        h = toggle('Торшер', true, 'switch', 'data-torch') + scaleD('Яркость', 64, '%', 1)
        break
      case 'Thermostat':
        h =
          lineL(thermometerD(x ?? 22), '<small>В комнате 21 °C</small>') +
          scaleD('Цель', x ?? 22, ' °C', 16, 28, 'data-dial')
        break
      case 'BlindControl':
        h = figureD('curtains') + scaleD('Открыто', 50, '%')
        break
      case 'OutletTile':
        h = smartStateD('Розетка', x ?? 1) + txt('Мощность', (x ?? 1) ? '46 Вт' : '0 Вт')
        break
      case 'ClimateSensor':
        h = statL(
          cell('Воздух', '22 °C', '', 'temperature'),
          cell('Влага', '48 %', '', 'humidity'),
          cell('CO₂', '610', 'ppm'),
        )
        break
      case 'ScenePreset':
        h =
          txt('Вечер дома', chip(v ? 'Активна' : 'Готова', v ? 'good' : 'neutral')) +
          localD(+!v, v ? 'Выйти из сцены' : 'Запустить', 'scene', !!v)
        break
      case 'AutomationRule':
        h = toggle('После заката') + rowL(icon('graphite'), icon('right'), icon('lamp'), 'Включить свет')
        break
      case 'EnergyMeter':
        h = txt('За сутки', '8,4 кВт·ч') + editSample('Столбцы')
        break
      case 'ProductCard':
        h = figureD('cable', 'Кабель DAC') + lineL('<b>2 400 ₽</b>', jump('Выбрать'))
        break
      case 'VariantPicker':
        h = choiceD(['1 м', '2 м', '3 м · нет'], v, 2) + txt('Цена', cashL(2400 + v * 500))
        break
      case 'RatingBreakdown':
        h =
          txt('4,8 из 5', '50 оценок') +
          drawAll([42, 6, 2], (v, i) => `<div class="spanD">${5 - i} ★${bar(v * 2)}${v}</div>`)
        break
      case 'WishlistButton':
        h = localD(+!v, v ? 'В избранном' : 'В избранное', 'heart', !!v) + txt('Товаров', 3 + v)
        break
      case 'MiniCart':
        h = txt('Кабель × 1', '2 400 ₽') + txt('SFP × 1', '4 200 ₽') + txt('Подытог', '6 600 ₽')
        break
      case 'PromoCode':
        h = couponD()
        break
      case 'DeliveryChoice':
        h = choiceD(['Самовывоз', 'Курьер'], v) + txt(v ? 'Завтра' : 'Сегодня', v ? '350 ₽' : 'Бесплатно')
        break
      case 'PickupPoint':
        h = figureD('pin-map', 'Пункт №03') + txt('10:00–21:00', '400 м') + '<small>ул. Лесная, 12</small>'
        break
      case 'OrderSummary':
        h =
          txt('Товары', '2 400 ₽') +
          txt('Скидка', '−240 ₽') +
          txt('Доставка', '350 ₽') +
          txt('Итого', '2 510 ₽')
        break
      case 'OrderTracker':
        h = choiceD(['Собран', 'В пути', 'Выдан'], x ?? 1) + bar((((x ?? 1) + 1) * 100) / 3)
        break
      default:
        throw Error('Missing component ' + n)
    }
    return `<div class="patternL domainD" data-domain="${n}">${h}</div>`
  }
  listen(scope, 'click', (e) => {
    const b = e.target.closest('[data-local]')
    if (!b) return
    const root = b.closest('[data-domain]'),
      par = root.parentNode,
      ind = [...root.querySelectorAll('button')].indexOf(b)
    par.innerHTML = domainWidget(root.dataset.domain, +b.dataset.local)
    par.querySelectorAll('button')[ind]?.focus({ preventScroll: true })
  })
  listen(scope, 'submit', (e) => {
    const el = e.target
    if (!el.dataset.formd) return
    e.preventDefault()
    const val = el.querySelector('input').value.trim(),
      out = el.querySelector('output')
    if (el.dataset.formd === 'code') {
      couponState.promo = matchesCode(val)
      couponState.bad = !couponState.promo
      out.textContent = couponState.promo ? `Скидка ${percent} % применена` : 'Код не найден'
    }
    if (el.dataset.formd === 'mail') {
      leadState.email = val
      out.textContent = 'Почта указана'
      el.querySelector('button').disabled = true
    }
    if (el.dataset.formd === 'search')
      out.textContent =
        storiesD
          .map((v) => v[0])
          .filter((v) => searchMatch(v, val))
          .join(' · ') || 'Нет совпадений'
  })
  listen(scope, 'input', (e) => {
    const el = e.target
    if (el.hasAttribute('data-torch'))
      el.closest('[data-domain]').querySelector('[type=range]').disabled = !el.checked
    if (!el.hasAttribute('data-suffix')) return
    el.closest('label').querySelector('output').textContent = el.value + el.dataset.suffix
    if (el.hasAttribute('data-dial'))
      el.closest('[data-domain]').querySelector('.dialD').outerHTML = thermometerD(+el.value)
  })

  factories.DesktopShell = () => ({
    d: 0,
    opened: [0, 1],
    mode: ['center', 'center'],
    menu: false,
    tray: false,
    wifi: true,
    brightness: 82,
    entry: 0,
    read: false,
  })
  renderers.DesktopShell = (s) => {
    const a = s.opened[s.d],
      m = s.mode[s.d],
      inner =
        a === 0
          ? tabsL('file', ['Проекты', 'Архивы', 'Загрузки'], s.entry) +
            drawAll(
              [
                ['Каталог.html', 'Заметки.txt'],
                ['Материалы.zip', 'Шрифты.zip'],
                ['Профиль.json', 'Цвета.json'],
              ][s.entry],
              (x, i) => txt(rowL(icon('article'), x), ['1,4 МБ', '56 КБ'][i]),
            )
          : a === 1
            ? fixedProcesses() + bar(23) + '<small>Процессор · 23 %</small>'
            : txt('Доступна версия 2.4', chip(s.read ? 'Прочитано' : 'Новое', s.read ? 'neutral' : 'good')) +
              act('readD', 'Отметить прочитанным', 'check', 'plain', s.read)
    const win =
      a === null
        ? ''
        : `<section class="appD ${m}">${lineL(
            rowL(icon(appGlyphs[a]), '<b>' + appsD[a] + '</b>'),
            rowL(
              ...[
                ['min', 'minus', 'Свернуть'],
                ['max', 'maximize', 'Изменить размер'],
                ['close', 'close', 'Закрыть окно'],
              ].map(([key, ic, label]) =>
                act(key, '', ic, 'tiny ghost', false, 'aria-label="' + label + '"'),
              ),
            ),
          )}${inner}</section>`
    return (
      lineL(
        tabsL('desk', ['Работа', 'Личное'], s.d),
        tabsL('snap', ['Слева', 'По центру', 'Справа'], ['lhs', 'center', 'rhs'].indexOf(m)),
      ) +
      `<div class="deskD"><div class="wallD" style="filter:brightness(${s.brightness}%)">${base.art}</div><div class="appsD">${win}${s.menu ? `<div class="flyD">${drawAll(appsD, (v, i) => act('open:' + i, v, appGlyphs[i]))}</div>` : ''}${s.tray ? `<div class="flyD trayD">${smartSwitchD('wifi', 'Wi-Fi', s.wifi)}${scaleD('Яркость', s.brightness, '%', 25, 100, 'data-desklight')}${rowL(icon('battery'), '82 %')}</div>` : ''}</div>${lineL(rowL(act('menu', 'Пуск', 'launcher', ''), ...appsD.map((v, i) => act('open:' + i, '', appGlyphs[i], (i === a ? '' : 'plain ') + 'tiny', false, 'aria-label="' + v + '"'))), act('tray', '12:45', s.wifi ? 'wifi' : 'offline', 'ghost', false, 'aria-label="Быстрые настройки"'))}</div>`
    )
  }
  function smartSwitchD(key, title, on, off = false) {
    return lineL(
      title,
      act(
        key,
        on ? 'Вкл.' : 'Выкл.',
        'power',
        on ? '' : 'plain',
        off,
        'aria-pressed="' + on + '" aria-label="' + title + '"',
      ),
    )
  }
  labActions.DesktopShell = (s, a, v) => {
    const i = s.d
    s.menu = a === 'menu' && !s.menu
    s.tray = (a === 'tray' && !s.tray) || ['wifi', 'brightness'].includes(a)
    if (a === 'desk') s.d = +v
    if (a === 'snap') s.mode[i] = ['lhs', 'center', 'rhs'][v]
    if (a === 'open') s.opened[i] = +v
    if (a === 'file') s.entry = +v
    if (a === 'readD') s.read = true
    if (a === 'wifi') s.wifi = !s.wifi
    if (a === 'max') s.mode[i] = s.mode[i] === 'max' ? 'center' : 'max'
    if (a === 'min' || a === 'close') {
      s.opened[i] = null
      if (a === 'close') s.mode[i] = 'center'
    }
  }
  listen(scope, 'keydown', (e) => {
    if (specName() === 'DesktopShell' && e.key === 'Escape' && !popup.open) doLab('dismissD')
  })
  const salesStages = ['Заявка', 'Предложение', 'Договор', 'Завершено']
  factories.SalesDesk = () => ({
    id: 0,
    deals: ['Кварц', 'Форма', 'Клевер', 'Вега'].map((name, i) => ({
      name,
      amount: [420000, 130000, 97000, 361000][i],
      stage: [1, 0, 1, 2][i],
      contact: ['Ирина Волкова', 'Олег Миронов', 'Анна Котова', 'Илья Серов'][i],
      next: '',
      events: ['Входящая заявка · сайт'],
    })),
  })
  renderers.SalesDesk = (s) => {
    const p = s.deals[s.id],
      open = s.deals.filter((x) => x.stage < 3),
      counts = salesStages.map((_, i) => s.deals.filter((x) => x.stage >= i).length)
    return (
      statL(
        cell('Открытые сделки', open.length, 'Из ' + s.deals.length, 'handshake'),
        cell('В работе', cashL(open.reduce((a, b) => a + b.amount, 0)), 'Сумма открытых'),
        cell('Завершено', counts[3], 'Сделок'),
      ) +
      `<div class="labSplit">${boxL(
        'Отдел продаж',
        listL(
          ['Компания', 'Этап', 'Сумма'],
          s.deals.map((d, i) => [
            pressL('deal:' + i, d.name, i === s.id, 'pickL'),
            salesStages[d.stage],
            cashL(d.amount),
          ]),
        ) +
          '<b>Достигли этапа</b>' +
          funnelD(salesStages, counts),
      )}${boxL(p.name, txt(rowL(icon('user'), p.contact), cashL(p.amount)) + tabsL('stage', salesStages, p.stage) + `<div class="labQuote">${esc(p.next || 'Новый контакт не назначен')}</div>` + rowL(act('contact', 'Следующий контакт', 'event', '', p.stage === 3), act('done', 'Выполнено', 'check', 'plain', !p.next)) + '<div class="ruleL"></div><b>История</b>' + drawAll(p.events, (m, i) => txt('#' + num2(p.events.length - i), esc(m))), chip(salesStages[p.stage], 'neutral'))}</div>`
    )
  }
  labActions.SalesDesk = (s, a, v) => {
    const d = s.deals[s.id]
    if (a === 'deal') s.id = +v
    if (a === 'stage' && d.stage !== +v) {
      d.stage = +v
      d.events.unshift('Этап · ' + salesStages[d.stage])
      if (d.stage === 3) d.next = ''
    }
    if (a === 'contact') {
      openDialog(
        'Следующий контакт',
        `<div class="labStack"><label>Тип<select id="followType"><option>Звонок</option><option>Письмо</option><option>Презентация</option></select></label><label>Дата и время<input type="datetime-local" value="2027-01-12T11:00" id="followDate" required></label>${act('addContact', 'Запланировать', 'check', '')}</div>`,
      )
      return false
    }
    if (a === 'addContact') {
      if (!q('#followDate').reportValidity()) return false
      d.next = q('#followType').value + ' · ' + q('#followDate').value.replace('T', ' ')
      d.events.unshift('План · ' + d.next)
      popup.close()
    }
    if (a === 'done' && d.next) {
      d.events.unshift('Выполнено · ' + d.next)
      d.next = ''
    }
  }
  factories.AlertConsole = () => ({
    id: 0,
    filter: 0,
    minute: 0,
    until: [0, 0, 0],
    acked: [false, false, false],
  })
  renderers.AlertConsole = (s) => {
    const i = s.id,
      silent = s.until[i] > s.minute,
      rows = monitorListD
        .map((m, k) => [
          pressL('alarm:' + k, m, s.id === k, 'pickL'),
          chip(['P2', 'P1', '?'][k], ['warn', 'bad', 'neutral'][k]),
          s.until[k] > s.minute ? 'Пауза' : s.acked[k] ? 'Принято' : 'Новое',
        ])
        .filter(
          (_, j) => !s.filter || (s.filter === 1 && j === 1) || (s.filter === 2 && s.until[j] > s.minute),
        )
    return (
      lineL(
        tabsL('filter', ['Все', 'Критичные', 'Пауза'], s.filter),
        rowL('Прошло · +' + s.minute + ' мин', act('tick', '+30 мин', 'clock')),
      ) +
      `<div class="labSplit">${boxL('Сигналы', rows.length ? listL(['Источник', 'Уровень', 'Уведомления'], rows) : 'Нет сигналов с таким фильтром', icon('bell'))}${boxL(monitorListD[i], lineL(chip(i === 2 ? 'Нет данных' : i === 1 ? 'Критично' : 'Внимание', i === 1 ? 'bad' : 'warn'), silent ? 'Ещё ' + (s.until[i] - s.minute) + ' мин' : 'Оповещения активны') + (i === 2 ? '<div class="labQuote">Источник не отвечает. Последний замер ' + (4 + s.minute) + ' мин назад.</div>' : txt(i ? 'Отклик · порог 180 мс' : 'Загрузка · порог 70 %', i ? '210 мс' : '82 %') + bar(i ? 95 : 82, i ? 'var(--badP)' : 'var(--warnP)')) + rowL(act('ack', s.acked[i] ? 'Принято' : 'Принять', 'check', '', s.acked[i]), act('mute', silent ? 'Снять паузу' : 'Пауза 30 мин', 'bell')) + txt('Дежурный', 'Анна · 09–21 МСК'))}</div><div class="labSplit">${boxL('Сервис API', uptimeD() + txt('Бюджет SLO', '28,08 мин'))}${boxL('Цепочка запроса', domainWidget('ServiceMap') + domainWidget('TraceWaterfall'))}</div>`
    )
  }
  labActions.AlertConsole = (s, a, v) => {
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
  const storiesD = [
    [
      'Сети без простоев',
      'network',
      'Сети',
      'Второй путь стоит проверять под нагрузкой. В штатном режиме потеря связи может остаться незаметной.',
      'Сопоставьте идентификаторы портов на каждом узле и проверьте маршрут от хоста до диска.',
      'Запишите время переключения и сравните с предыдущим испытанием.',
    ],
    [
      'Как читать график задержки',
      'pulse',
      'Данные',
      'Среднее значение скрывает редкие долгие запросы. Процентиль показывает, какую задержку испытала основная часть запросов.',
      'Выделите интервал пика и сравните его с изменением длины очереди.',
      'Добавьте на график отметки событий из журнала.',
    ],
    [
      'Что занимает место в пуле',
      'pool',
      'Хранение',
      'Занятая область может включать данные, резерв и снимки. У каждого из этих слоёв своя политика освобождения места.',
      'Для оценки доступного объёма сравните показатели физического пула и логических томов.',
      'Вынесите долю резерва в отдельный сегмент шкалы.',
    ],
  ]
  factories.KnowledgeSite = () => ({ id: null, filter: 0, query: '', saved: [], section: 0 })
  renderers.KnowledgeSite = (s) => {
    const current = storiesD[s.id],
      ids = range(3).filter(
        (i) =>
          (!s.filter || s.saved.includes(i)) && searchMatch(storiesD[i][0] + ' ' + storiesD[i][2], s.query),
      )
    const content = current
      ? `<div class="storyD">${boxL(current[0], txt(current[2], 'Часть ' + (1 + s.section) + ' из 3') + bar(((1 + s.section) * 100) / 3) + tabsL('part', ['Введение', 'Метод', 'Вывод'], s.section) + '<p>' + current[s.section + 3] + '</p>' + rowL(act('backD', 'К статьям', 'left'), act('saveD', s.saved.includes(s.id) ? 'Убрать из закладок' : 'В закладки', 'bookmark', '')))}</div>`
      : `<form id="siteFormD" class="formD"><input type="search" aria-label="Поиск публикаций" value="${esc(s.query)}" placeholder="Поиск по журналу"><button class="uBtn">Найти</button>${act('clearD', 'Очистить')}</form><div class="goodsGrid">${drawAll(ids, (i) => boxL('', figureD(storiesD[i][1]) + lineL(storiesD[i][2], '<small>1 мин</small>') + '<h3>' + storiesD[i][0] + '</h3>' + act('read:' + i, 'Читать', 'right', ''))) || 'В этом разделе пока ничего нет.'}</div>`
    return boxL(
      '',
      lineL(logoD(), tabsL('filter', ['Журнал', 'Закладки · ' + s.saved.length], s.filter)) +
        '<div class="ruleL"></div>' +
        content +
        '<div class="ruleL"></div>' +
        lineL('© Север · 2026', 'hello@example.org'),
    )
  }
  labActions.KnowledgeSite = (s, a, v) => {
    if (a === 'part') s.section = +v
    if (a === 'read') {
      s.id = +v
      s.section = 0
    }
    if (a === 'backD' || a === 'filter') s.id = null
    if (a === 'filter') s.filter = +v
    if (a === 'clearD') {
      s.query = ''
      s.filter = 0
    }
    if (a === 'saveD')
      s.saved = s.saved.includes(s.id) ? s.saved.filter((k) => k !== s.id) : [...s.saved, s.id]
  }
  const planNames = ['Базовый', 'Команда', 'Студия']
  factories.LaunchPage = () => ({ plan: 1, cycle: 0, submitted: false })
  renderers.LaunchPage = (s) =>
    `<div class="launchPage">${lineL(rowL(icon('cloud'), '<b>Облако</b>'), act('pricing', 'Тарифы', 'down', 'ghost'))}<div class="heroD"><div><h2>Одно место для всей команды</h2><p>Храните файлы, обсуждайте правки и возвращайтесь к прошлым версиям.</p>${act('pricing', 'Выбрать тариф', 'down', '')}</div>${base.art}</div>${gainsD()}${lineL('<h3 id="plansD" tabindex="-1">Тарифы</h3>', tabsL('cycle', ['Месяц', 'Год · 2 месяца в подарок'], s.cycle))}<div class="plansD">${drawAll(planNames, (v, k) => pressL('plan:' + k, `<b>${v}</b><strong>${cashL([190, 990, 2490][k] * (s.cycle ? 10 : 1))}</strong><span>за ${s.cycle ? 'год' : 'месяц'}</span><small>${['1 место · 100 ГБ', '10 мест · 1 ТБ', '30 мест · 5 ТБ'][k]}</small>`, k === s.plan, 'planD'))}</div>${boxL('Заявка · ' + planNames[s.plan], s.submitted ? chip('Данные заявки заполнены.') : `<form id="salesFormD" class="formD"><input type="email" placeholder="name@example.org" aria-label="Рабочая почта" required><button class="uBtn">Проверить заявку</button></form>`)}${faqD()}</div>`
  labActions.LaunchPage = (s, a, v) => {
    if (a === 'pricing') {
      q('#plansD').scrollIntoView({ block: 'center' })
      q('#plansD').focus({ preventScroll: true })
      return false
    }
    if (a === 'plan' || a === 'cycle') {
      s[a] = +v
      s.submitted = false
      if (a === 'plan') requestAnimationFrame(() => q('#salesFormD input')?.focus())
    }
  }
  listen(scope, 'submit', (e) => {
    if (e.target.id === 'siteFormD') {
      e.preventDefault()
      labs.KnowledgeSite.query = e.target.querySelector('input').value
      refreshLab()
    }
    if (e.target.id === 'salesFormD') {
      e.preventDefault()
      labs.LaunchPage.email = e.target.querySelector('input').value.trim()
      labs.LaunchPage.submitted = true
      refreshLab()
    }
  })

  factories.SmartHome = () => ({
    id: 0,
    saved: null,
    areas: homeRooms.map((name, i) => ({
      name,
      temp: [22, 21, 19][i],
      target: [23, 21, 20][i],
      level: [64, 92, 42][i],
      light: true,
      blinds: 50,
      outlet: i === 1,
      online: true,
      humidity: [45, 48, 54][i],
    })),
  })
  renderers.SmartHome = (s) => {
    const r = s.areas[s.id],
      off = !r.online,
      attr = (key) => 'data-home="' + key + '" ' + (off ? 'disabled' : ''),
      watts = s.areas.reduce(
        (sum, a) => sum + (a.online ? (a.light ? a.level * 0.12 : 0) + (a.outlet ? 46 : 0) : 0),
        0,
      )
    return (
      lineL(
        rowL(act('evening', 'Вечер', 'graphite'), act('away', 'Никого нет', 'door')),
        rowL(
          act('saveScene', 'Сохранить сцену', 'save'),
          act('loadScene', 'Моя сцена', 'scene', '', !s.saved),
        ),
      ) +
      `<div class="labSplit">${boxL('Мой дом', `<div class="floorD big">${drawAll(s.areas, (v, i) => pressL('room:' + i, icon(homePics[i]) + '<b>' + v.name + '</b>' + (v.online ? v.temp + ' °C' + (v.light ? ' · ' + v.level + ' %' : ' · свет выкл.') : 'Без связи'), s.id === i))}</div>` + statL(cell('Устройства', '<span id="wattsD">' + Math.round(watts) + '</span> Вт', 'В сети', 'energy'), cell('За сутки', '8,4 кВт·ч', 'Дом', 'meter')) + tabsL('room', homeRooms, s.id))}${boxL(r.name, lineL(thermometerD(r.target), statL(cell('Текущая', r.temp + ' °C', off ? 'Последняя' : 'В комнате'), cell('Влажность', r.humidity + ' %', off ? 'Последняя' : 'Сейчас'))) + scaleD('Уставка', r.target, ' °C', 16, 28, attr('target')) + '<div class="ruleL"></div>' + smartSwitchD('light', rowL(icon('lamp'), 'Свет'), r.light, off) + scaleD('Яркость', r.level, '%', 1, 100, attr('level') + (r.light ? '' : ' disabled')) + scaleD('Шторы открыты', r.blinds, '%', 0, 100, attr('blinds')) + smartSwitchD('outlet', rowL(icon('socket'), 'Розетка'), r.outlet, off) + act('online', off ? 'Вернуть связь' : 'Имитировать потерю связи', 'wifi', 'ghost'), off ? chip('Без связи', 'warn') : chip('В сети'))}</div>`
    )
  }
  labActions.SmartHome = (s, a, v) => {
    const r = s.areas[s.id]
    if (a === 'room') s.id = +v
    if (['light', 'outlet', 'online'].includes(a) && (a === 'online' || r.online)) r[a] = !r[a]
    if (a === 'saveScene') {
      s.saved = s.areas.map(({ target, level, light, blinds, outlet }) => ({
        target,
        level,
        light,
        blinds,
        outlet,
      }))
      notify('Сцена сохранена для трёх комнат')
    }
    if (['loadScene', 'away', 'evening'].includes(a)) {
      let missing = []
      s.areas.forEach((v, i) => {
        if (!v.online) {
          missing.push(v.name)
          return
        }
        Object.assign(
          v,
          a === 'loadScene'
            ? s.saved[i]
            : a === 'away'
              ? { target: 18, light: false, outlet: false, blinds: 0 }
              : { target: 22, light: true, level: 35, blinds: 20 },
        )
      })
      notify(
        missing.length ? 'Пропущено · ' + missing.join(', ') : 'Сцена применена',
        !missing.length,
      )
    }
  }
  listen(scope, 'input', (e) => {
    const el = e.target
    if (el.hasAttribute('data-desklight')) {
      labs.DesktopShell.brightness = +el.value
      q('.wallD').style.filter = 'brightness(' + el.value + '%)'
    }
    if (!el.hasAttribute('data-home')) return
    const s = labs.SmartHome,
      r = s.areas[s.id]
    if (!r.online) return
    r[el.dataset.home] = +el.value
    q('#labRoot .dialD').outerHTML = thermometerD(r.target)
    q('#wattsD').textContent = Math.round(
      s.areas.reduce(
        (sum, a) => sum + (a.online ? (a.light ? a.level * 0.12 : 0) + (a.outlet ? 46 : 0) : 0),
        0,
      ),
    )
    if (el.dataset.home === 'level') {
      const room = q('#labRoot .floorD [aria-pressed=true]')
      room.lastChild.textContent = r.temp + ' °C · ' + r.level + ' %'
    }
  })
  factories.CheckoutFlow = () => ({ qty: 1, sku: 0, delivery: 0, promo: false, step: 0, bad: false })
  renderers.CheckoutFlow = (s) => {
    const total = s.qty * [2400, 2900][s.sku],
      discount = s.promo && hasPromotion ? total * percent / 100 : 0,
      cost = s.delivery ? 350 : 0,
      sum = total - discount + cost
    const panel = boxL(
      'Итог заказа',
      txt('Товары · ' + s.qty + ' шт.', cashL(total)) +
        txt('Скидка', '−' + cashL(discount)) +
        txt('Доставка', cashL(cost)) +
        '<div class="ruleL"></div>' +
        txt('К оплате', cashL(sum)) +
        (s.step ? '' : act('order', 'Оформить заказ', 'receipt', '')),
    )
    if (s.step)
      return `<div class="labSplit">${boxL('Заказ', chip(['', 'Принят', 'Собран', s.delivery ? 'У курьера' : 'В пункте выдачи', 'Получен'][s.step]) + bar(s.step * 25) + txt('Товар', 'DAC · ' + (s.sku + 1) + ' м') + txt('Способ', s.delivery ? 'Курьер' : 'Самовывоз') + act(s.step === 4 ? 'again' : 'next', s.step === 4 ? 'Новый заказ' : 'Следующий этап', 'right', ''))}${panel}</div>`
    return `<div class="labSplit">${boxL('Кабель DAC', figureD('cable', '10 Гбит/с') + rowL(act('sku:0', '1 м', '', !s.sku ? '' : 'plain'), act('sku:1', '2 м', '', s.sku ? '' : 'plain'), act('sku:2', '3 м · нет', '', 'plain', true)) + lineL(cashL([2400, 2900][s.sku]), rowL(act('decr', 'Убрать', 'minus', 'plain', s.qty === 1), s.qty + ' шт.', act('incr', 'Добавить', 'plus', 'plain', s.qty === 8))) + '<div class="ruleL"></div>' + tabsL('delivery', ['Самовывоз', 'Курьер'], s.delivery) + (s.delivery ? 'Завтра · 12:00 – 16:00' : 'Пункт №03 · Лесная, 12 · 10:00–21:00'))}<div class="labStack">${boxL('Промокод', s.promo && hasPromotion ? lineL(chip(esc(code) + ' · ' + percent + ' %'), act('uncode', 'Убрать')) : `<form class="formD" id="codeD"><input placeholder="Промокод" aria-label="Введите код" required maxlength="24"><button class="uBtn plain">Применить</button></form>${s.bad ? chip('Код не найден', 'warn') : ''}`)}${panel}</div></div>`
  }
  labActions.CheckoutFlow = (s, a, v) => {
    if (a === 'delivery' || a === 'sku') s[a] = +v
    if (a === 'decr' || a === 'incr') s.qty = Math.min(8, Math.max(1, s.qty + (a === 'decr' ? -1 : 1)))
    if (a === 'uncode') s.promo = false
    if (a === 'order' || a === 'next') s.step = Math.min(4, s.step + 1)
    if (a === 'again') labs.CheckoutFlow = factories.CheckoutFlow()
  }
  listen(scope, 'submit', (e) => {
    if (e.target.id !== 'codeD') return
    e.preventDefault()
    const s = labs.CheckoutFlow
    s.promo = matchesCode(e.target.querySelector('input').value)
    s.bad = !s.promo
    refreshLab()
  })

  listen(scope, 'click', (e) => {
    const tr = e.target.closest('#labRoot tr')
    if (!tr || e.target.closest('button,a,input,select')) return
    const hit = tr.querySelector('.pickL')
    if (hit) doLab(hit.dataset.lab, e)
  })
  listen(scope, 'contextmenu', (e) => {
    const tr = e.target.closest('[data-id="ObjectExplorer"] tr')
    const item = tr?.querySelector('[data-lab^="pick:"]')
    if (!item) return
    e.preventDefault()
    const s = labs.ObjectExplorer,
      i = +item.dataset.lab.split(':')[1]
    s.id = i
    s.view = 0
    refreshLab()
    openDialog(
      s.pools[i].name,
      rowL(...['Сводка', 'Тома', 'IOPS', 'События', 'Свойства'].map((m, k) => act('tab:' + k, m))),
      false,
    )
  })
  listen(scope, 'click', (e) => {
    if (e.target.closest('#uiDialog [data-lab^="tab:"]')) popup.close()
  })

  // Составные поля, меню и реестр. Вся модель хранится в текущей вкладке.
  const ring3 = (v, tone = 'var(--hi)', w = 50) =>
    `<svg role="img" aria-label="${v} %" width="${w}" height="${w}" viewBox="0 0 52 52"><circle cx="26" cy="26" r="21" fill="none" stroke="var(--line)" stroke-width="4"/><circle cx="26" cy="26" r="21" fill="none" stroke="${tone}" stroke-linecap="round" stroke-width="4" pathLength="100" stroke-dasharray="${Math.min(100, v)} 100" transform="rotate(-90 26 26)"/><text x="26" y="30" text-anchor="middle" fill="var(--fg)" font-size="12" font-weight="700">${v}</text></svg>`
  const tone3 = (i) => ['#5784ed', '#0da78b', '#9871e8', '#e09639', '#d85f83', '#439bb9'][i % 6]
  const sig3 = (str, i, ic = '') =>
    `<span class="sig3" style="--sig:${tone3(i)}">${
      ic
        ? icon(ic)
        : esc(
            str
              .split(' ')
              .map((m) => m[0])
              .join('')
              .slice(0, 2),
          )
    }</span>`
  const meter3 = (a, b = 100, h = 0) =>
    `<span class="meter3" style="--m:${Math.max(0, Math.min(100, (100 * a) / Math.max(1, b)))}%;--sig:${tone3(h)}"></span>`
  const mini3 = (vs, h = 0, mode = 'line') => {
    const max = Math.max(...vs, 1),
      p = vs.map((v, i) => [3 + (i * 114) / (vs.length - 1), 38 - (34 * v) / max]),
      l = p.map((a) => a.join(',')).join(' ')
    return `<svg class="mini3" viewBox="0 0 120 42" role="img" aria-label="${vs.join(' · ')}" style="color:${tone3(h)}">${mode === 'line' ? `<polygon points="3,41 ${l} 117,41" fill="currentColor" opacity=".1"/><polyline points="${l}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="117" cy="${p.at(-1)[1]}" r="2.7" fill="currentColor"/>` : drawAll(p, ([x, y], i) => rect((i * 120) / p.length, y, 100 / p.length, 40 - y, i === p.length - 1 ? 'currentColor' : 'color-mix(in srgb,currentColor 60%,transparent)', 2))}</svg>`
  }
  const small3 = (str) => '<span class="mut3">' + str + '</span>'
  const pill3 = (label, i = 0) => `<span class="pill3" style="--sig:${tone3(i)}"><i></i>${label}</span>`
  const db3 = (cmd, label, ic = '', kind = '', extra = '') =>
    `<button type="button" class="bt3 ${kind}" data-ra="${cmd}" ${extra}>${ic ? icon(ic) : ''}${label}</button>`
  const ico3 = (cmd, ic, title, off = false) =>
    db3(cmd, '', ic, 'sq3', `aria-label="${esc(title)}" title="${esc(title)}" ${off ? 'disabled' : ''}`)
  const ck3 = (cmd, on, label) =>
    db3(
      cmd,
      on ? icon('check') : '',
      '',
      'ck3',
      `role="checkbox" aria-label="${esc(label)}" aria-checked="${!!on}"`,
    )
  const tag3 = (text, side) => `<div class="both3"><b>${text}</b>${side}</div>`
  const lane3 = (...nodes) => `<div class="lane3">${nodes.join('')}</div>`
  const vgroup3 = (...nodes) => `<div class="vgroup3">${nodes.join('')}</div>`
  const symbols3 = { 'Не меньше': '≥', 'Не больше': '≤', Равно: '=', Больше: '>', Меньше: '<' }
  const cues3 = {
    Команда: 'users',
    Партнёры: 'handshake',
    Личное: 'lock',
    Проекты: 'layers',
    Поставки: 'truck',
    Курсы: 'book',
    Договоры: 'article',
    Бюджет: 'wallet',
    Готовность: 'gauge',
    Срок: 'calendar',
    Компактная: 'list',
    Обычная: 'table',
    Свободная: 'panels',
    Да: 'check',
    Нет: 'close',
    Начало: 'clock',
    Страна: 'globe',
    Город: 'pin-map',
    'Часовой пояс': 'clock',
  }
  const markChoice3 = (text, i, ic = '') => {
    let sign = symbols3[text],
      id = cues3[text] || ic
    if (sign) return `<span class="operator3" aria-hidden="true">${sign}</span>`
    return `<span class="leadmark3" aria-hidden="true">${sig3(text, i, id)}</span>`
  }
  const field3 = (key, list, idx = 0, ic = '', lbl = 'Выбрать', help = []) => {
    let rich = help.length > 0 && key !== 'source' && key !== 'multiple',
      v = String(list[idx])
    return `<button type="button" class="field3 ${rich ? 'rich3' : ''}" data-field3="${key}" data-opts3="${esc(JSON.stringify(list))}" data-notes3="${esc(JSON.stringify(help))}" data-sel3="${idx}" aria-label="${esc(lbl + ' · ' + v)}" aria-haspopup="listbox" aria-expanded="false">${rich ? markChoice3(v, idx, ic === 'user' ? '' : ic) : symbols3[v] ? markChoice3(v, idx) : ic ? icon(cues3[v] || ic) : ''}<span class="label3">${esc(v)}${rich && help[idx] ? '<small>' + esc(help[idx]) + '</small>' : ''}</span>${icon('chevron-down')}</button>`
  }
  const ops3 = ['Не меньше', 'Не больше', 'Равно']
  function condition3(cols, field, op, scalar, i = 0, custom = false) {
    const key = custom ? 'i' : 'key:' + i,
      operator = custom ? 'k' : 'op:' + i
    const inp = `<label class="amt3"><input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="9" aria-label="Значение условия ${i + 1}" ${custom ? 'data-val3="amount"' : 'data-rule3="' + i + '"'} value="${esc(String(scalar))}"><span>${unit3[field]}</span></label>`
    return `<div class="clause3 ${custom ? 'solo3' : ''}">${field3(key, cols, field, 'layers', 'Поле')}${field3(operator, ops3, op, '', 'Условие')}${inp}${custom ? '' : ico3('del:' + i, 'close', 'Убрать условие')}</div>`
  }
  let pop3 = null,
    trigger3 = null,
    focus3 = 0
  function close3(restore = false) {
    if (!pop3) return
    pop3.remove()
    pop3 = null
    trigger3?.setAttribute('aria-expanded', 'false')
    if (restore) trigger3?.focus({ preventScroll: true })
    trigger3 = null
  }
  function choose3(k) {
    const source = trigger3,
      key = source.dataset.field3
    close3(true)
    source.dispatchEvent(new CustomEvent('fieldpick', { bubbles: true, detail: { key, index: k } }))
  }
  function open3(el) {
    if (el === trigger3) {
      close3()
      return
    }
    close3()
    trigger3 = el
    const opts = JSON.parse(el.dataset.opts3),
      notes = JSON.parse(el.dataset.notes3),
      sel = +el.dataset.sel3
    const menu = (pop3 = root.ownerDocument.createElement('div'))
    menu.className = 'popover3'
    el.setAttribute('aria-expanded', 'true')
    menu.innerHTML = `<label class="find3">${icon('search')}<input type="search" role="combobox" aria-controls="items3" aria-expanded="true" placeholder="Найти вариант" aria-label="Фильтр вариантов" autocomplete="off"></label><div role="listbox" id="items3"></div><footer>↑ ↓ &nbsp; Выбор &nbsp; · &nbsp; Enter &nbsp; · &nbsp; Esc</footer>`
    ;(el.closest('dialog') || scope).append(menu)
    const input = menu.querySelector('input'),
      ls = menu.querySelector('[role=listbox]')
    const align = () => {
      const r = el.getBoundingClientRect()
      menu.style.width = Math.min(innerWidth - 24, Math.max(265, r.width)) + 'px'
      menu.style.left = Math.max(10, Math.min(innerWidth - menu.offsetWidth - 12, r.left)) + 'px'
      menu.style.top =
        Math.max(
          8,
          Math.min(
            innerHeight - menu.offsetHeight - 10,
            r.bottom + menu.offsetHeight + 12 > innerHeight && r.top > menu.offsetHeight
              ? r.top - menu.offsetHeight - 6
              : r.bottom + 6,
          ),
        ) + 'px'
    }
    const mark = () => {
      for (const n of ls.children) n.classList.toggle('hover3', +n.dataset.num3 === focus3)
      const here = ls.querySelector('.hover3')
      here?.scrollIntoView({ block: 'nearest' })
      if (here) input.setAttribute('aria-activedescendant', here.id)
      else input.removeAttribute('aria-activedescendant')
    }
    function fill() {
      const ids = range(opts.length).filter((i) => searchMatch(opts[i] + ' ' + (notes[i] || ''), input.value))
      focus3 = ids.includes(sel) ? sel : (ids[0] ?? -1)
      ls.innerHTML =
        drawAll(
          ids,
          (i) =>
            `<button role="option" id="opt3-${i}" data-num3="${i}" tabindex="-1" aria-selected="${sel === i}">${markChoice3(opts[i], i)}<span>${esc(opts[i])}${notes[i] ? '<small>' + esc(notes[i]) + '</small>' : ''}</span>${sel === i ? icon('check') : ''}</button>`,
        ) || '<p>Совпадений нет</p>'
      align()
      mark()
    }
    input.oninput = fill
    menu.onkeydown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        close3(true)
      }
      if (e.key === 'Tab') close3(true)
      if (e.key === 'Enter') {
        e.preventDefault()
        if (focus3 >= 0) choose3(focus3)
      }
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
        e.preventDefault()
        const ids = [...ls.querySelectorAll('button')].map((b) => +b.dataset.num3)
        if (ids.length) {
          let i = ids.indexOf(focus3)
          focus3 =
            ids[
              e.key === 'Home'
                ? 0
                : e.key === 'End'
                  ? ids.length - 1
                  : (i + ids.length + (e.key === 'ArrowDown' ? 1 : -1)) % ids.length
            ]
          mark()
        }
      }
    }
    ls.onclick = (e) => {
      const b = e.target.closest('button')
      if (b) choose3(+b.dataset.num3)
    }
    fill()
    input.focus({ preventScroll: true })
  }
  listen(
    scope,
    'pointerdown',
    (e) => {
      if (pop3 && !pop3.contains(e.target) && !trigger3.contains(e.target)) close3()
    },
    true,
  )
  listen(scope, 'click', (e) => {
    const f = e.target.closest('[data-field3]')
    if (f) open3(f)
  })
  listen(scope, 'keydown', (e) => {
    if (e.key === 'ArrowDown' && e.target.matches('[data-field3]')) {
      e.preventDefault()
      open3(e.target)
    }
  })
  listen(window, 'hashchange', () => close3())
  listen(window, 'resize', () => close3())
  listen(
    scope,
    'scroll',
    (e) => {
      if (pop3 && !pop3.contains(e.target)) close3()
    },
    true,
  )
  const sources3 = [
    [
      'Проекты',
      'Бюджет',
      'PR',
      'Обновление сайта|Мобильный кабинет|Новая айдентика|Витрина магазина|Сервис доставки|Аналитика продаж|Платформа обучения|Личный кабинет|Портал команды|Программа лояльности|Точки выдачи|Дизайн-система',
      'Дизайн|Разработка|Запуск|Готово',
      [
        'palette',
        'phone',
        'shapes',
        'shop',
        'truck',
        'bar-chart',
        'education',
        'user',
        'users',
        'heart',
        'pin-map',
        'components',
      ],
    ],
    [
      'Поставки',
      'Стоимость',
      'SH',
      'Казань — Пермь|Самара — Уфа|Тула — Москва|Омск — Томск|Липецк — Орёл|Москва — Тверь|Курск — Брянск|Сочи — Краснодар|Пермь — Уфа|Тула — Рязань|Москва — Ярославль|Киров — Казань',
      'Сборка|В пути|На выдаче|Доставлено',
      ['truck', 'rail', 'parcel', 'warehouse'],
    ],
    [
      'Договоры',
      'Сумма',
      'DC',
      'Маяк|Линия|Арка|Спектр|Квадро|Полюс|Вертикаль|Ладога|Контур|Прометей|Гранит|Стрела',
      'Черновик|Проверка|Подпись|Закрыт',
      ['article', 'approval', 'sign', 'book'],
    ],
    [
      'Курсы',
      'Выручка',
      'ED',
      'Типографика|3D-модели|Анализ данных|Фотография|Язык SQL|Инженерия|Анимация|Иллюстрация|Экономика|Веб-дизайн|Архитектура|Математика',
      'Набор|Обучение|Экзамен|Завершён',
      ['education', 'book', 'article', 'image'],
    ],
  ]
  const people3 = ['Анна Белова', 'Илья Миронов', 'Лев Орлов', 'Мира Ли']
  const amt3 = (v) => v.toLocaleString('ru-RU').replaceAll(' ', '\u00a0') + '\u00a0₽'
  const sum3 = (rows) => rows.reduce((a, b) => a + b.amount, 0)
  function rows3() {
    return (props.rows ?? []).map((row, index) => ({
      ...row,
      id: index,
      ref: esc(row.id),
      ic: row.ic ?? 'folder',
    }))
  }
  const col3 = ['Объект', 'Этап', 'Ответственный', 'Бюджет', 'Прогресс', 'Срок']
  const state3 = (n, src = 0) => ({
    src,
    rows: rows3(),
    sort: -1,
    sign: 1,
    id: 0,
    sel: n === 'BulkActions' || n === 'SelectionSummary' ? [0, 2].filter(i => i < (props.rows?.length ?? 0)) : [],
    open: [0],
    pins: [],
    query: '',
    mode: 0,
    rule: n === 'FilterBuilder' ? [{ key: 0, op: 0, num: 150000 }] : [],
    or: 0,
    tab: 0,
    stage: 0,
    columns: [1, 2, 3, 4, 5],
    hide: [],
    page: 0,
    edit: -1,
    history: [],
    panel:
      n === 'FilterBuilder'
        ? 'filter'
        : n === 'ColumnChooser'
          ? 'columns'
          : n === 'Details' || n === 'MasterDetail'
            ? 'detail'
            : '',
    actor: 1,
    view: null,
    first: Math.min(1, Math.max(0, (props.rows?.length ?? 0) - 1)),
    last: Math.min(3, Math.max(0, (props.rows?.length ?? 0) - 1)),
    day: 14,
    mapping: [0, 1, 2],
    confirmed: false,
  })
  const recPool3 = {}
  const stateOf3 = (n) => (recPool3[n] ??= state3(n))
  const fetch3 = (s, n) => {
    let a = s.rows.filter(
      (r) =>
        searchMatch(r.name + ' ' + r.ref + ' ' + people3[r.owner], s.query) &&
        (!s.stage || s.stage === r.stage + 1) &&
        (!s.rule.length ||
          s.rule[s.or ? 'some' : 'every']((f) => {
            const v = [r.amount, r.pct, r.date][f.key]
            return [v >= f.num, v <= f.num, v === +f.num][f.op]
          })),
    )
    if (n === 'FacetBrowser' && s.mode) a = a.filter((r) => r.owner === s.mode - 1)
    if (n === 'SortStack') a.sort((x, y) => x.stage - y.stage || (y.amount - x.amount) * (s.mode ? -1 : 1))
    else if (s.sort >= 0)
      a.sort((x, y) => {
        const f = ['name', 'stage', 'owner', 'amount', 'pct', 'date'][s.sort]
        return s.sign * (f === 'name' ? x.name.localeCompare(y.name, 'ru') : x[f] - y[f])
      })
    if (n === 'PinnedRows') a.sort((a, b) => Number(s.pins.includes(b.id)) - Number(s.pins.includes(a.id)))
    return a
  }
  const tab3 = (cmd, labels, index) =>
    `<div class="tabs3">${drawAll(labels, (l, i) => db3(cmd + ':' + i, l, '', '', `aria-pressed="${index === i}"`))}</div>`
  const obj3 = (r, cmd = 'inspect', sub = '') =>
    `<button class="obj3" data-ra="${cmd}:${r.id}">${sig3('', r.id, r.ic)}<span><b>${esc(r.name)}</b><small>${sub || r.ref}</small></span></button>`
  const who3 = (k) => lane3(sig3(people3[k], k), people3[k])
  const status3 = (s, r) => pill3(sources3[s.src][4].split('|')[r.stage], [2, 0, 3, 1][r.stage])
  const fields3 = (s) => col3.map((v, i) => (i === 3 ? sources3[s.src][1] : v))
  const line3 = (...args) => `<div class="both3">${args.join('')}</div>`
  const unit3 = ['₽', '%', 'дек.']
  function filter3(s) {
    const columns = [sources3[s.src][1], 'Готовность', 'Срок']
    return `<div class="tools3">${line3(lane3(icon('filter'), '<b>Условия</b>', tab3('or', ['Все', 'Любое'], s.or)), db3('newRule', 'Правило', 'plus'))}
 ${drawAll(s.rule, (r, i) => condition3(columns, r.key, r.op, r.num, i))}${!s.rule.length ? small3('Условия не заданы. Видны все записи.') : ''}</div>`
  }
  function cols3(s, exp = false) {
    return `<div class="tools3">${line3('<b>Поля представления</b>', exp ? db3('csv', 'CSV', 'download', 'solid3') : db3('resetCols', 'Вернуть', 'reset'))}<div class="colset3">${drawAll(s.columns, (k, i) => line3(lane3(ck3('col:' + k, !s.hide.includes(k), fields3(s)[k]), fields3(s)[k]), lane3(ico3('left:' + i, 'left', 'Раньше · ' + fields3(s)[k], !i), ico3('right:' + i, 'right', 'Позже · ' + fields3(s)[k], i === s.columns.length - 1))))}</div></div>`
  }
  const timeline3 = (s, r) =>
    `<div class="flow3">${drawAll(sources3[s.src][4].split('|'), (v, k) => `<button data-ra="point:${k}" aria-pressed="${s.tab === k}"><i>${icon(k <= r.stage ? 'check' : 'clock')}</i><span>${v}</span><small>${k <= r.stage ? 'Пройдено' : 'План'}</small></button>`)}</div>` +
    line3(
      s.tab ? 'После этапа «' + sources3[s.src][4].split('|')[s.tab - 1] + '»' : 'Начало работы',
      status3(s, { stage: s.tab }),
    )
  function inspector3(s) {
    const r = s.rows[s.id]
    return `<section class="ins3">${line3(obj3(r, 'pick'), ico3('panel:off', 'close', 'Закрыть карточку'))}${line3(status3(s, r), small3('Срок · ' + r.date + ' декабря'))}${tab3('pane', ['Обзор', 'Этапы', 'Правки'], s.pane || 0)}
 ${s.pane === 2 ? audit3(s, r) : s.pane === 1 ? timeline3(s, r) : vgroup3(line3(vgroup3(small3(fields3(s)[3]), '<strong>' + amt3(r.amount) + '</strong>'), ring3(r.pct, tone3(r.id), 64)), line3(small3('Ответственный'), who3(r.owner)), mini3([16, 29, 25, 38, 34, 40, 52, r.pct], r.id), small3('Динамика выполнения · 8 замеров'))}
 ${line3(ico3('prev', 'left', 'Предыдущая'), db3('edit:' + r.id, 'Изменить сумму', 'edit'), ico3('next', 'right', 'Следующая'))}${s.edit === r.id ? editable3(s, r) : ''}</section>`
  }
  const editable3 = (s, r) =>
    `<div class="edit3"><label class="amt3"><input aria-label="Новая сумма" data-numedit3 type="number" min="0" max="999999999" step="1" value="${r.amount}">₽</label>${ico3('commit:' + r.id, 'check', 'Сохранить сумму')}${ico3('cancelEdit', 'close', 'Отменить правку')}</div>`
  const audit3 = (s, r) =>
    vgroup3(
      ...s.history
        .filter((x) => r == null || x.id === r.id)
        .map((x) => line3(small3(s.rows[x.id].ref), x.before + icon('right') + x.after)),
      small3('Исходные значения · версия 1'),
    )
  function colsTable3(s, n, big, rows, only) {
    const keys = only || [0, ...s.columns.filter((v) => !s.hide.includes(v))],
      head = fields3(s),
      bulk = ['BulkActions', 'SelectionSummary', 'DataGrid', 'RangeSelection'].includes(n)
    const selected = fetch3(s, n).filter((r) => s.sel.includes(r.id))
    const piece = bulk
      ? `<th>${ck3('all', selected.length === fetch3(s, n).length, 'Выделить результаты')}</th>`
      : ''
    let th =
      piece +
      drawAll(
        keys,
        (k) =>
          `<th class="k${k}"><button data-ra="sort:${k}">${head[k]}${icon(s.sort === k ? (s.sign > 0 ? 'up' : 'down') : 'sort')}</button></th>`,
      )
    const body = drawAll(rows, (r) => {
      const id = r.id,
        opened = s.open.includes(id)
      const a = drawAll(keys, (k) => {
        const value =
          k === 0
            ? lane3(
                n === 'PinnedRows'
                  ? db3(
                      'pin:' + id,
                      '',
                      'pin',
                      'sq3',
                      'aria-label="Закрепить ' + r.name + '" aria-pressed="' + s.pins.includes(id) + '"',
                    )
                  : '',
                obj3(r, n === 'RowExpansion' ? 'expand' : 'inspect'),
              )
            : k === 1
              ? status3(s, r)
              : k === 2
                ? who3(r.owner)
                : k === 3
                  ? s.edit === id && s.panel !== 'detail'
                    ? editable3(s, r)
                    : `<button class="money3" data-ra="edit:${id}">${amt3(r.amount)} ${n === 'InlineEdit' || n === 'AuditTrail' ? icon('edit') : ''}</button>`
                  : k === 4
                    ? `<div class="prog3">${meter3(r.pct, 100, r.stage === 3 ? 1 : 0)}${r.pct} %</div>`
                    : num2(r.date) + ' дек.'
        return `<td class="k${k}">${value}</td>`
      })
      return `<tr class="${(s.sel.includes(id) && bulk) || (s.panel === 'detail' && s.id === id) ? 'marked3' : ''}">${bulk ? '<td>' + ck3('mark:' + id, s.sel.includes(id), 'Выбрать ' + r.name) + '</td>' : ''}${a}</tr>${n === 'RowExpansion' && opened ? `<tr><td colspan="${keys.length}">${line3(who3(r.owner), status3(s, r), r.pct + ' % · ' + r.date + ' дек.')}</td></tr>` : ''}`
    })
    return `<div class="scroll3"><table class="grid3"><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table></div>`
  }
  function recordGrid3(s, n, big) {
    const rows = fetch3(s, n),
      take = big ? 6 : 3,
      max = Math.max(1, Math.ceil(rows.length / take))
    s.page = Math.min(s.page, max - 1)
    const short = !big || s.panel === 'detail',
      view = rows.slice(take * s.page, take * (s.page + 1))
    const header = line3(
      `<label class="find3">${icon('search')}<input type="search" data-find3 placeholder="Имя или номер" aria-label="Поиск записей" value="${esc(s.query)}"></label>`,
      lane3(
        db3(
          'panel:filter',
          'Фильтры' + (s.rule.length ? ' · ' + s.rule.length : ''),
          'filter',
          '',
          'aria-pressed="' + (s.panel === 'filter') + '"',
        ),
        ico3('panel:columns', 'table', 'Настроить колонки'),
        big ? ico3('csv', 'download', 'Скачать CSV') : '',
      ),
    )
    const filter = s.panel === 'filter' ? filter3(s) : s.panel === 'columns' ? cols3(s) : ''
    const chosen = rows.filter((r) => s.sel.includes(r.id)),
      cnt = chosen.length
    const basket =
      cnt && ['BulkActions', 'SelectionSummary', 'DataGrid', 'RangeSelection'].includes(n)
        ? `<div class="basket3">${line3(lane3(ico3('clearSel', 'close', 'Снять выделение'), '<b>Выбрано ' + cnt + '</b>', amt3(sum3(chosen))), n === 'SelectionSummary' ? 'Среднее ' + amt3(Math.round(sum3(chosen) / cnt)) : lane3(field3('actor', people3, s.actor, 'user', 'Назначить'), db3('assign', 'Назначить', '', 'solid3')))}</div>`
        : ''
    let viewcols = short ? [0, ...s.columns.filter((k) => !s.hide.includes(k)).slice(0, 2)] : null
    if (!big && n === 'FilterBuilder') viewcols = [0, [3, 4, 5][s.rule[0]?.key || 0]]
    if (short && ['InlineEdit', 'AuditTrail', 'ProgressTable', 'RowExpansion'].includes(n))
      viewcols = [0, n === 'ProgressTable' ? 4 : 3]
    if (!big && n === 'ColumnChooser') viewcols = null
    const grid = rows.length ? colsTable3(s, n, big, view, viewcols) : empty3(0)
    const total = line3(
      small3(
        rows.length
          ? `${s.page * take + 1}–${Math.min((s.page + 1) * take, rows.length)} из ${rows.length}`
          : 'Нет записей',
      ),
      big ? '<b>' + amt3(sum3(rows)) + '</b>' : '',
      lane3(
        ico3('pg:-1', 'left', 'Предыдущая страница', s.page === 0),
        ico3('pg:1', 'right', 'Следующая страница', s.page >= max - 1),
      ),
    )
    return vgroup3(
      big || n === 'DataGrid' ? header : '',
      filter,
      basket,
      `<div class="${s.panel === 'detail' ? 'split3' : 'plain3'}">${vgroup3(grid, total)}${s.panel === 'detail' ? inspector3(s) : ''}</div>`,
      n === 'AuditTrail' ? audit3(s) : '',
    )
  }
  function empty3(i) {
    return `<div class="empty3">${sig3('', [0, 2, 4][i], ['search', 'folder', 'wifi'][i])}<b>${['Нет совпадений', 'Здесь пока пусто', 'Не удалось получить данные'][i]}</b>${small3(['Измените запрос или снимите условия', 'Добавьте записи', 'Последняя попытка в 10:34'][i])}${db3('recover', ['Сбросить', 'Обновить', 'Повторить'][i], 'refresh')}</div>`
  }
  const slice3 = (s, index) => range(4).map((k) => fetch3(s, '').filter((r) => r[index] === k))
  const pairs3 = (s, n) =>
    line3(
      field3(
        'id',
        s.rows.map((r) => r.name),
        s.id,
        'folder',
        'Запись',
      ),
      status3(s, s.rows[s.id]),
    )
  function tree3(s, n) {
    const by = s.mode ? 'stage' : 'owner',
      names = s.mode ? sources3[s.src][4].split('|') : people3
    return vgroup3(
      tab3('mode', ['Ответственный', 'Этап'], s.mode),
      ...slice3(s, by).map((arr, k) => {
        const opened = s.open.includes(k)
        return `<div class="tree3">${line3(db3('expand:' + k, esc(names[k]) + ' · ' + arr.length, opened ? 'chevron-down' : 'chevron-right', 'bare3', 'aria-expanded="' + opened + '"'), '<b>' + amt3(n === 'GroupedRows' ? Math.round(sum3(arr) / (arr.length || 1)) : sum3(arr)) + '</b>')}${opened ? '<div>' + drawAll(arr, (r) => vgroup3(line3(obj3(r, 'pick'), status3(s, r), amt3(r.amount)), s.id === r.id ? line3(meter3(r.pct, 100, 1), small3(r.pct + ' % · ' + r.date + ' декабря · ' + people3[r.owner])) : '')) + '</div>' : ''}</div>`
      }),
      n === 'GroupedRows' ? small3('Показана средняя сумма по группе') : '',
    )
  }
  const collection3 = (s, n, big) => {
    const r = s.rows[s.id],
      id = r.id,
      avg = (a) => Math.round(sum3(a) / a.length),
      names = sources3[s.src][4].split('|'),
      rows = s.rows
    const f = field3
    if (n === 'VirtualTable')
      return vgroup3(
        line3(
          '<b>' + (rows.length) + ' записей</b>',
          lane3(
            `<label class="amt3"><input data-jump3 value="1" type="number" min="1" max="${rows.length}" aria-label="Номер записи"></label>`,
            ico3('jump', 'enter', 'К номеру'),
          ),
        ),
        `<div class="virt3" tabindex="0"><div style="height:${(rows.length) * 44}px"><div class="virtInner3">${renderVirtual3(s, 0)}</div></div></div>`,
      )
    if (n === 'TreeGrid' || n === 'GroupedRows') return tree3(s, n)
    if (n === 'FilterBuilder' && s.panel === '' && !big)
      return vgroup3(db3('panel:filter', 'Открыть фильтры', 'filter'), recordGrid3(s, n, big))
    if (n === 'EmptyState' && !s.recovered)
      return vgroup3(tab3('mode', ['Поиск', 'Новая база', 'Ошибка'], s.mode), empty3(s.mode))
    if (n === 'Timeline') return vgroup3(pairs3(s), timeline3(s, r))
    if (n === 'LogViewer')
      return vgroup3(
        tab3('mode', ['Все', 'INFO', 'WARN', 'ERROR'], s.mode),
        ...rows
          .slice(0, big ? 9 : 5)
          .filter((i) => !s.mode || i.id % 3 === s.mode - 1)
          .map((a) =>
            line3(
              small3('11:' + num2(43 - a.id)),
              pill3(['INFO', 'WARN', 'ERROR'][a.id % 3], [0, 3, 4][a.id % 3]),
              obj3(a, 'pick'),
              a.id === id ? small3(['Сохранено', 'Ожидание', 'Нет связи'][a.id % 3]) : '',
            ),
          ),
      )
    if (n === 'List' || n === 'RecordGallery' || n === 'ProgressTable') {
      const layout = n === 'RecordGallery' ? 'boxes3' : 'items3'
      return vgroup3(
        line3(
          f('stage', ['Все этапы', ...names], s.stage, 'filter', 'Этап'),
          db3('sort:4', 'Прогресс', s.sign === 1 ? 'up' : 'down'),
        ),
        `<div class="${layout}">${drawAll(fetch3(s, n).slice(0, big ? 12 : 4), (a) => `<article class="${a.id === s.id ? 'em3' : ''}">${line3(obj3(a, 'pick'), ring3(a.pct, tone3(a.stage), 40))}${n === 'RecordGallery' || a.id === s.id ? line3(status3(s, a), amt3(a.amount)) : ''}${a.id === s.id ? line3(who3(a.owner), num2(a.date) + ' дек.') : ''}</article>`)}</div>`,
      )
    }
    if (n === 'PivotGrid' || n === 'ResourceMatrix') {
      const mx = n === 'ResourceMatrix'
      return vgroup3(
        tab3('mode', ['Количество', 'Сумма'], s.mode),
        `<div class="scroll3">${table(
          ['Команда', ...(mx ? ['1–7 дек.', '8–14 дек.', '15–21 дек.', '22–28 дек.'] : names), 'Итого'],
          slice3(s, 'owner').map((arr, i) => [
            people3[i],
            ...range(4).map((j) => {
              const bucket = arr.filter((r) => (mx ? Math.floor((r.date - 1) / 7) === j : r.stage === j))
              return `<span class="matrix3" style="--shade:${bucket.length * 14}%">${bucket.length ? (s.mode ? amt3(sum3(bucket)) : bucket.length) : '—'}</span>`
            }),
            s.mode ? amt3(sum3(arr)) : arr.length,
          ]),
        )}</div>`,
        line3(small3('По всем записям'), s.mode ? amt3(sum3(rows)) : rows.length),
      )
    }
    if (n === 'SavedViews')
      return vgroup3(
        line3(
          field3('stage', ['Все', ...names], s.stage, 'bookmark', 'Этап'),
          db3('saveView', 'Сохранить', 'save'),
        ),
        s.view ? db3('useView', 'Мой вид · ' + ['Все', ...names][s.view.stage], 'bookmark') : '',
        recordGrid3(s, n, big),
      )
    if (n === 'FacetBrowser')
      return vgroup3(
        lane3(
          ...people3.map((m, i) =>
            db3(
              'facet:' + i,
              m + ' · ' + slice3(s, 'owner')[i].length,
              'user',
              '',
              'aria-pressed="' + (s.mode === i + 1) + '"',
            ),
          ),
        ),
        recordGrid3(s, n, big),
      )
    if (n === 'SortStack')
      return vgroup3(
        lane3(
          pill3('1 · Этап'),
          f('mode', ['2 · Сначала дорогие', '2 · Сначала дешёвые'], s.mode, 'sort', 'Затем'),
        ),
        recordGrid3(s, n, big),
      )
    if (n === 'RowDiff' || n === 'CellHistory' || n === 'Deduplication') {
      const before = rows3()[id].amount,
        old = Math.round(before * 0.9),
        dupe = n === 'Deduplication'
      return vgroup3(
        pairs3(s),
        small3(
          dupe
            ? 'Текущая запись и импорт по одному ID'
            : n === 'CellHistory'
              ? 'История суммы'
              : 'Сравнение редакций',
        ),
        `<div class="scroll3">${table(['Поле', dupe ? 'Импорт' : 'v1', 'Сейчас'], [[fields3(s)[3], amt3(old), amt3(r.amount)], ...(!s.mode ? [['Этап', names[r.stage], names[r.stage]]] : [])])}</div>`,
        line3(
          n === 'RowDiff'
            ? db3('mode:' + +!s.mode, s.mode ? 'Все поля' : 'Только изменения', 'diff')
            : db3('version:' + old, dupe ? 'Взять из импорта' : 'Вернуть v1', 'undo'),
          db3('version:' + before, dupe ? 'Оставить свою' : 'Вернуть v2', 'redo'),
        ),
        audit3(s, r),
      )
    }
    if (n === 'DataQuality')
      return vgroup3(
        small3('Готовность ниже порога'),
        tab3('mode', ['30 %', '60 %', '90 %'], s.mode),
        ...rows
          .filter((x) => x.pct < (s.mode + 1) * 30)
          .map((a) => line3(obj3(a, 'pick'), pill3(a.pct + ' %', 3), a.id === id ? amt3(a.amount) : '')),
      )
    if (n === 'ImportMapping')
      return vgroup3(
        ...['title', 'owner', 'total'].map((m, i) =>
          line3(
            '<code>' + m + '</code>',
            icon('right'),
            f('mapping:' + i, ['Название', 'Ответственный', 'Сумма'], s.mapping[i], '', 'Поле ' + m),
          ),
        ),
        new Set(s.mapping).size !== 3
          ? pill3('Повтор поля', 4)
          : db3('accept', s.confirmed ? 'Схема принята' : 'Принять схему', 'check', 'solid3'),
      )
    if (n === 'ExportBuilder')
      return vgroup3(
        cols3(s, true),
        small3(rows.length + ' строк · UTF-8'),
        colsTable3(s, n, big, rows.slice(0, 2)),
      )
    if (n === 'GridTotals')
      return vgroup3(
        tab3('mode', ['Сумма', 'Среднее', 'Максимум'], s.mode),
        colsTable3(s, n, big, rows.slice(0, 4), [0, 3]),
        line3(
          'По ' + rows.length + ' записям',
          amt3([sum3(rows), avg(rows), Math.max(...rows.map((v) => v.amount))][s.mode]),
        ),
      )
    if (n === 'TransposedGrid') {
      const a = rows[(id + 1) % rows.length]
      return vgroup3(
        pairs3(s),
        `<div class="scroll3">${table(
          ['Поле', esc(r.name), esc(a.name)],
          [
            ['Сумма', amt3(r.amount), amt3(a.amount)],
            ['Этап', status3(s, r), status3(s, a)],
            ['Готовность', r.pct + ' %', a.pct + ' %'],
          ],
        )}</div>`,
      )
    }
    if (n === 'RecordBoard')
      return `<div class="board3">${drawAll(slice3(s, 'stage'), (a, i) => `<div class="vgroup3" data-lane3="${i}">${pill3(names[i] + ' · ' + a.length, i)}${drawAll(a, (v) => `<article draggable="true" data-object3="${v.id}" class="${s.id === v.id ? 'chosen3' : ''}">${obj3(v, 'pick')}${meter3(v.pct, 100, i)}${s.id === v.id ? line3(who3(v.owner), small3(v.date + ' дек.')) : ''}${line3(ico3('back3:' + v.id, 'left', 'Предыдущий этап · ' + v.name, i === 0), amt3(v.amount), ico3('advance:' + v.id, 'right', 'Следующий этап · ' + v.name, i === 3))}</article>`)}</div>`)}</div>`
    if (n === 'RangeSelection') {
      const a = rows.slice(Math.min(s.first, s.last), Math.max(s.first, s.last) + 1)
      s.sel = a.map((o) => o.id)
      return vgroup3(
        line3(
          f(
            'first',
            rows.map((r) => r.ref),
            s.first,
            '',
            'Начало',
          ),
          icon('right'),
          f(
            'last',
            rows.map((r) => r.ref),
            s.last,
            '',
            'Конец',
          ),
        ),
        colsTable3(s, n, big, a, [0, 3]).replaceAll('role="checkbox"', 'disabled role="checkbox"'),
        line3('Выбрано · ' + a.length, amt3(sum3(a))),
      )
    }
    if (n === 'DataCalendar')
      return vgroup3(
        line3('<b>Декабрь 2026</b>', small3('Сроки')),
        `<div class="cal3">${drawAll(['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс', ''], small3)}${drawAll(range(31), (i) => db3('day:' + (i + 1), i + 1, '', rows.some((r) => r.date === i + 1) ? 'due3' : '', 'aria-pressed="' + (s.day === i + 1) + '"'))}</div>`,
        drawAll(
          rows.filter((r) => r.date === s.day),
          (a) => line3(obj3(a, 'pick'), status3(s, a)),
        ) || small3('Сроков нет'),
      )
    if (n === 'DrillDown') {
      const a = slice3(s, 'owner')
      return vgroup3(
        ...a.map((list, i) =>
          line3(
            db3('mode:' + i, people3[i], 'user', '', 'aria-pressed="' + (i === s.mode) + '"'),
            meter3(sum3(list), Math.max(1, ...a.map(sum3)), i),
            amt3(sum3(list)),
          ),
        ),
        colsTable3(s, n, big, a[s.mode], [0, 3]),
      )
    }
    return recordGrid3(s, n, big)
  }
  const renderVirtual3 = (s, start) =>
    drawAll(
      range(9).filter((i) => i + start < (s.rows.length)),
      (i) => {
        const r = s.rows[(i + start) % s.rows.length]
        return line3(small3('#' + (i + start + 1)), esc(r.name), status3(s, r), amt3(r.amount))
      },
    )
  const showRec3 = (s, n, big) =>
    `<div class="rec3" data-rec3="${n}" data-big3="${+big}">${collection3(s, n, big)}</div>`
  let pageRec3 = 'DataGrid',
    domainRec3 = 0
  function desk3() {
    const s = stateOf3(pageRec3),
      rows = fetch3(s, pageRec3),
      all = rows,
      fin = all.filter((r) => r.stage === 3).length
    return `<section class="desk3">${line3(
      lane3(
        sig3('', s.src, ['layers', 'truck', 'article', 'book'][s.src]),
        '<strong>' + sources3[s.src][0] + '</strong>',
        small3('· ' + rows.length),
      ),
      lane3(
        field3(
          'source',
          sources3.map((a) => a[0]),
          s.src,
          'grid',
          'Источник',
          ['Дизайн и разработка', 'Логистика', 'Согласования B2B', 'Образование'],
        ),
        ico3('reset', 'refresh', 'Вернуть исходные данные'),
        `<a class="bt3" href="${linkTo('item-' + pageRec3)}">${icon('expand')}Открыть</a>`,
      ),
    )}<div class="stat3">${drawAll(
      [
        [fields3(s)[3], amt3(sum3(rows)), 0],
        ['В работе', all.length - fin, 2],
        ['Завершено', fin, 1],
      ],
      ([label, value, i], k) =>
        `<div>${vgroup3(small3(label), '<strong>' + value + '</strong>')}${mini3(
          range(Math.max(2, all.length)).map((j) => {
            const x = all.slice(0, j + 1)
            return k ? x.filter((r) => (k === 2 ? r.stage === 3 : r.stage !== 3)).length : sum3(x)
          }),
          i,
          k === 0 ? 'line' : 'bar',
        )}</div>`,
    )}</div>
 ${tab3('gridPage', ['Реестр', 'Фильтры', 'Колонки', 'Иерархия', 'Редактор', 'Выбор', 'Инспектор', 'Сводная', 'Доска'], ['DataGrid', 'FilterBuilder', 'ColumnChooser', 'TreeGrid', 'InlineEdit', 'BulkActions', 'Details', 'PivotGrid', 'RecordBoard'].indexOf(pageRec3))}
 ${(s.rule.length || s.query) && s.panel !== 'filter' ? line3(lane3(pill3('Результаты · ' + rows.length + ' из ' + s.rows.length), ...s.rule.map((r) => small3([sources3[s.src][1], 'Готовность', 'Срок'][r.key] + ' ' + symbols3[ops3[r.op]] + ' ' + r.num + ' ' + unit3[r.key]))), db3('unfilter', 'Снять отбор', 'close', 'bare3')) : ''}<div id="primaryRec3">${showRec3(s, pageRec3, true)}</div></section>`
  }
  const sourceOf3 = (root) => root.closest('[data-rec3]')?.dataset.rec3 || pageRec3
  function paint3(root, focusKey = '', sel = false) {
    const el = root.closest('[data-rec3]'),
      n = sourceOf3(root)
    let host
    if (root.closest('.desk3')) {
      host = q('#deskZone3')
      let pos = host.querySelector('.board3')?.scrollLeft || 0
      host.innerHTML = desk3()
      if (pos) host.querySelector('.board3')?.scrollTo(pos, 0)
      for (const node of scope.querySelectorAll('#gallery .uTile [data-rec3]')) {
        const name = node.dataset.rec3
        if (name === n || name === pageRec3) node.innerHTML = collection3(stateOf3(name), name, false)
      }
    } else if (el) {
      host = el
      let pos = el.querySelector('.board3')?.scrollLeft || 0
      host.innerHTML = collection3(stateOf3(n), n, !!+el.dataset.big3)
      if (pos) el.querySelector('.board3')?.scrollTo(pos, 0)
      if (q('#deskZone3') && pageRec3 === n) q('#deskZone3').innerHTML = desk3()
    }
    if (!host || !focusKey) return
    const target = host.querySelector(focusKey)
    target?.focus({ preventScroll: true })
    if (sel) target?.select()
  }
  function runRec3(b, e, cmd = b.dataset.ra, choice = null) {
    const n = sourceOf3(b),
      s = stateOf3(n),
      [a, m] = cmd.split(':'),
      k = +m,
      visible = fetch3(s, n)
    let focus = '[data-ra="' + cmd + '"]',
      select = false
    const setAmount = (row, num) => {
      if (row.amount !== num) {
        s.history.unshift({ id: row.id, before: amt3(row.amount), after: amt3(num) })
        row.amount = num
      }
    }
    if (choice !== null) {
      focus = '[data-field3="' + cmd + '"]'
      if (a === 'source') {
        domainRec3 = choice
        for (let key of groups.data.items) recPool3[key] = state3(key, choice)
        renderResults()
        return
      }
      if (a === 'key' || a === 'op') {
        s.rule[k][a] = choice
        if (a === 'key') s.rule[k].num = [150000, 50, 12][choice]
      } else if (a === 'mapping') {
        s.mapping[k] = choice
        s.confirmed = false
      } else s[a] = choice
      s.page = 0
    } else
      switch (a) {
        case 'gridPage': {
          const old = pageRec3
          pageRec3 = [
            'DataGrid',
            'FilterBuilder',
            'ColumnChooser',
            'TreeGrid',
            'InlineEdit',
            'BulkActions',
            'Details',
            'PivotGrid',
            'RecordBoard',
          ][k]
          if (old !== pageRec3) {
            const next = stateOf3(pageRec3)
            for (let key of [
              'rows',
              'history',
              'sel',
              'id',
              'columns',
              'hide',
              'stage',
              'page',
              'sort',
              'sign',
              'query',
            ])
              next[key] = s[key]
            next.rule = s.rule
            if (pageRec3 === 'FilterBuilder' && !s.rule.length) next.rule = state3('FilterBuilder').rule
            next.or = s.or
            next.panel = state3(pageRec3).panel
            next.edit = -1
          }
          break
        }
        case 'unfilter':
          s.query = ''
          s.stage = 0
          s.rule = []
          s.page = 0
          break
        case 'reset':
          for (let name of groups.data.items) recPool3[name] = state3(name, s.src)
          pageRec3 = 'DataGrid'
          renderResults()
          return
        case 'panel':
          s.panel = s.panel === m || m === 'off' ? '' : m
          s.edit = -1
          break
        case 'newRule':
          if (s.rule.length < 6) s.rule.push({ key: 1, op: 0, num: 50 })
          else notify('Допускается до шести условий')
          break
        case 'del':
          s.rule.splice(k, 1)
          s.page = 0
          break
        case 'or':
          s.or = k
          s.page = 0
          break
        case 'sort':
          s.sign = s.sort === k ? -s.sign : 1
          s.sort = k
          s.page = 0
          break
        case 'pg':
          s.page += k
          break
        case 'expand':
        case 'col':
        case 'mark':
        case 'pin': {
          const key = { expand: 'open', col: 'hide', mark: 'sel', pin: 'pins' }[a],
            arr = s[key]
          if (a === 'mark' && e.shiftKey && s.anchor != null) {
            const x = visible.findIndex((r) => r.id === s.anchor),
              y = visible.findIndex((r) => r.id === k)
            if (x >= 0) {
              s.sel = visible.slice(Math.min(x, y), Math.max(x, y) + 1).map((r) => r.id)
              break
            }
          }
          if (a === 'mark') s.anchor = k
          arr.includes(k) ? arr.splice(arr.indexOf(k), 1) : arr.push(k)
          break
        }
        case 'all':
          s.sel = visible.every((r) => s.sel.includes(r.id)) ? [] : visible.map((r) => r.id)
          break
        case 'clearSel':
          s.sel = []
          break
        case 'assign': {
          let cnt = 0
          for (let r of visible)
            if (s.sel.includes(r.id) && s.actor !== r.owner) {
              s.history.unshift({ id: r.id, before: people3[r.owner], after: people3[s.actor] })
              r.owner = s.actor
              cnt++
            }
          notify('Изменено записей · ' + cnt)
          s.sel = []
          break
        }
        case 'left':
        case 'right': {
          let j = k + (a === 'left' ? -1 : 1)
          ;[s.columns[k], s.columns[j]] = [s.columns[j], s.columns[k]]
          break
        }
        case 'resetCols':
          s.columns = [1, 2, 3, 4, 5]
          s.hide = []
          break
        case 'pick':
        case 'inspect':
          if ((e.ctrlKey || e.shiftKey || e.metaKey) && n === 'DataGrid') return runRec3(b, e, 'mark:' + k)
          s.id = k
          s.edit = -1
          if (a === 'inspect') s.panel = 'detail'
          break
        case 'next':
        case 'prev':
          s.id = (s.id + (a === 'next' ? 1 : s.rows.length - 1)) % s.rows.length
          s.edit = -1
          break
        case 'edit':
          s.id = k
          s.edit = k
          focus = '[data-numedit3]'
          select = true
          break
        case 'cancelEdit':
          s.edit = -1
          break
        case 'commit': {
          const input = b.closest('.edit3').querySelector('input')
          if (!input.value.trim() || !input.checkValidity()) {
            input.setAttribute('aria-invalid', 'true')
            input.focus()
            notify('Укажите целую сумму от 0 до 999 999 999 ₽', false)
            return
          }
          setAmount(s.rows[k], +input.value)
          s.edit = -1
          notify('Изменение сохранено')
          break
        }
        case 'recover':
          s.recovered = true
          s.query = ''
          s.stage = 0
          s.rule = []
          s.mode = 0
          s.page = 0
          break
        case 'pane':
          s.pane = k
          break
        case 'point':
          s.tab = k
          break
        case 'day':
          s.day = k
          break
        case 'mode':
          s.mode = k
          break
        case 'facet':
          s.mode = s.mode === k + 1 ? 0 : k + 1
          break
        case 'saveView':
          s.view = JSON.parse(JSON.stringify({ stage: s.stage, query: s.query, rule: s.rule, or: s.or }))
          break
        case 'useView':
          Object.assign(s, JSON.parse(JSON.stringify(s.view)))
          break
        case 'version':
          setAmount(s.rows[s.id], k)
          break
        case 'advance':
        case 'back3':
        case 'lane3': {
          const r = s.rows[k],
            next = choice ?? (a === 'lane3' ? +cmd.split(':')[2] : r.stage + (a === 'back3' ? -1 : 1)),
            names = sources3[s.src][4].split('|')
          if (next !== r.stage && next >= 0 && next <= 3) {
            s.history.unshift({ id: k, before: names[r.stage], after: names[next] })
            r.stage = next
            r.pct = [20, 55, 80, 100][next]
            s.id = k
          }
          break
        }
        case 'accept':
          s.confirmed = true
          break
        case 'jump': {
          const h = b.closest('.rec3')
          h.querySelector('.virt3').scrollTop = (+h.querySelector('[data-jump3]').value - 1) * 44
          return
        }
        case 'csv': {
          const keys = [0, ...s.columns.filter((i) => !s.hide.includes(i))],
            toLine = (arr) => keys.map((i) => '"' + String(arr[i]).replaceAll('"', '""') + '"').join(',')
          saveAs(
            '\ufeff' +
              [
                toLine(fields3(s)),
                ...visible.map((r) =>
                  toLine([
                    r.name,
                    sources3[s.src][4].split('|')[r.stage],
                    people3[r.owner],
                    r.amount,
                    r.pct,
                    r.date + ' дек.',
                  ]),
                ),
              ].join('\r\n'),
            'view.csv',
            'text/csv',
          )
          return
        }
      }
    paint3(b, focus, select)
  }
  listen(scope, 'fieldpick', (e) => {
    if (e.target.closest('.rec3,.desk3')) runRec3(e.target, e, e.detail.key, e.detail.index)
  })
  listen(scope, 'click', (e) => {
    let b = e.target.closest('[data-ra]')
    if (!b) return
    if (b.closest('.rec3,.desk3')) runRec3(b, e)
  })
  listen(
    scope,
    'keydown',
    (e) => {
      const b = e.target
      if (b.matches('[data-numedit3]') && ['Escape', 'Enter'].includes(e.key)) {
        e.preventDefault()
        e.stopPropagation()
        runRec3(b, e, e.key === 'Enter' ? 'commit:' + stateOf3(sourceOf3(b)).edit : 'cancelEdit')
      }
    },
    true,
  )
  listen(scope, 'input', (e) => {
    const b = e.target
    if (!b.matches('[data-find3],[data-rule3]')) return
    const s = stateOf3(sourceOf3(b)),
      isFind = b.hasAttribute('data-find3'),
      pos = b.selectionStart
    if (isFind) s.query = b.value
    else {
      const v = b.value.replace(/[^0-9]/g, '').slice(0, 9)
      s.rule[b.dataset.rule3].num = v === '' ? '' : Number(v)
    }
    s.page = 0
    const key = isFind ? '[data-find3]' : '[data-rule3="' + b.dataset.rule3 + '"]'
    paint3(b, key)
    if (root.activeElement.matches(key)) root.activeElement.setSelectionRange(pos, pos)
  })
  listen(
    scope,
    'scroll',
    (e) => {
      const el = e.target
      if (el.matches?.('.virt3')) {
        const start = Math.floor(el.scrollTop / 44)
        let inner = el.querySelector('.virtInner3')
        inner.style.transform = 'translateY(' + start * 44 + 'px)'
        inner.innerHTML = renderVirtual3(stateOf3('VirtualTable'), start)
      }
    },
    true,
  )

  let chipDrag3 = null
  listen(scope, 'dragstart', (e) => {
    const t = e.target.closest('[data-object3]')
    if (!t) return
    chipDrag3 = t
    e.dataTransfer.setData('text/plain', t.dataset.object3)
    t.classList.add('ghost3')
  })
  listen(scope, 'dragover', (e) => {
    let col = e.target.closest('[data-lane3]')
    if (!col || !chipDrag3 || chipDrag3.closest('.board3') !== col.closest('.board3')) return
    e.preventDefault()
    scope.querySelectorAll('.dropMark3').forEach((el) => el.classList.remove('dropMark3'))
    col.classList.add('dropMark3')
  })
  listen(scope, 'drop', (e) => {
    let col = e.target.closest('[data-lane3]')
    if (col && chipDrag3 && chipDrag3.closest('.board3') === col.closest('.board3')) {
      e.preventDefault()
      let id = chipDrag3.dataset.object3
      chipDrag3 = null
      runRec3(col, e, 'lane3:' + id + ':' + col.dataset.lane3)
    }
  })
  listen(scope, 'dragend', () => {
    chipDrag3 = null
    scope.querySelectorAll('.dropMark3,.ghost3').forEach((t) => t.classList.remove('ghost3', 'dropMark3'))
  })
  // Каждый тип графика рисуется векторно. Общий выбор периода меняет детерминированную выборку.
  function graph3(kind, label, period = 0, seed = 0) {
    let svg = '',
      hint = ''
    const m = kind,
      is = (...list) => list.includes(m),
      C = tone3,
      D = drawAll,
      R = (n, f) => D(range(n), f),
      a = (i) => Math.abs(Math.sin((i + 73) * 2.34 + period * 4.6 + seed * 0.8) * 611.38) % 1,
      B = (x, y, w, h, c = 0, r = 2, t = '') => rect(x, y, w, h, typeof c === 'number' ? C(c) : c, r, t),
      L = (x, y, u, v, c = 'var(--line)', w = 1) => pathD(`M${x} ${y}L${u} ${v}`, c, w),
      pt = (i, d, n = 8, x = 160, y = 78) => [
        x + d * Math.sin((2 * Math.PI * i) / n),
        y - d * Math.cos((2 * Math.PI * i) / n),
      ],
      poly = (p, c, w = 2, f = 'none', other = '') => pathD('M' + p.join(' L'), c, w, f, other),
      alpha = (v, s) => `<g opacity="${v}">${s}</g>`,
      grid = R(5, (i) => L(10, 12 + i * 32, 310, 12 + i * 32)),
      arc = (r, p, l, w, c) =>
        `<circle cx="160" cy="78" transform="rotate(-90 160 78)" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" pathLength="100" stroke-dasharray="${l} 100" stroke-dashoffset="${-p}"/>`
    if (m === 'radar')
      svg =
        R(4, (i) =>
          poly(
            range(9).map((j) => pt(j, 16 * (i + 1))),
            'var(--line)',
            1,
          ),
        ) +
        R(2, (i) =>
          poly(
            range(9).map((j) => pt(j, 20 + 44 * a(i * 9 + (j % 8)))),
            C(i),
            2,
            C(i) + '28',
          ),
        ) +
        R(8, (i) => cir(...pt(i, 20 + 44 * a(i)), 3, C(0)))
    else if (is('rose', 'polar', 'radial', 'chord', 'semi', 'concentric', 'sun')) {
      if (m === 'chord')
        svg = R(
          10,
          (i) =>
            arc(64, i * 10, 9, 10, C(i)) +
            alpha(
              0.55,
              pathD(
                `M${pt(i, 58, 10)}Q160,78 ${pt(i + 3 + Math.floor(a(i) * 4), 58, 10)}`,
                C(i),
                3 + a(i) * 6,
              ),
            ),
        )
      else if (m === 'semi')
        svg =
          `<g transform="translate(0 60) rotate(-90 160 78)">${arc(103, 0, 50, 24, 'var(--line)') + arc(103, 0, 28 + a(3) * 20, 24, C(0))}</g>` +
          words(Math.round(56 + a(3) * 40) + '%', 160, 118, 'middle', 'var(--fg)', 32)
      else if (m === 'concentric')
        svg = R(
          4,
          (i) => arc(63 - i * 15, 0, 100, 10, 'var(--line)') + arc(63 - i * 15, 0, 35 + a(i) * 60, 10, C(i)),
        )
      else if (m === 'sun')
        svg = R(
          4,
          (i) =>
            arc(34, i * 25, 24.5, 26, C(i)) +
            arc(60, i * 25, 9 + a(i) * 4, 21, C(i)) +
            alpha(0.48, arc(60, i * 25 + 9.5 + a(i) * 4, 15 - a(i) * 4, 21, C(i))),
        )
      else {
        let n = m === 'rose' ? 28 : m === 'radial' ? 40 : 12
        svg =
          R(3, (i) => arc(20 + i * 21, 0, 100, 1, 'var(--line)')) +
          R(n, (i) => {
            let v = 18 + a(i) * 50
            return m === 'radial'
              ? L(...pt(i, 20, n), ...pt(i, v + 6, n), C(Math.floor(i / 8)), 4)
              : arc(v / 2 + 5, (i * 100) / n, 94 / n, v - 9, C(m === 'rose' ? i % 3 : i))
          })
      }
    } else if (is('waffle', 'calendarHeat', 'dots', 'unitChart', 'hex', 'corr', 'confusion', 'raster')) {
      const w = {
          waffle: 14,
          calendarHeat: 18,
          dots: 18,
          unitChart: 10,
          hex: 17,
          corr: 7,
          confusion: 4,
          raster: 32,
        }[m],
        h = Math.min(Math.ceil(w / 2), m === 'corr' ? 7 : m === 'confusion' ? 4 : 7)
      let z = Math.min(298 / w, 142 / h)
      svg = R(w * h, (i) => {
        let x = i % w,
          y = Math.floor(i / w),
          X = 160 - (w * z) / 2 + x * z,
          Y = 78 - (h * z) / 2 + y * z,
          v = a(i),
          c = C(Math.floor(2 * v))
        if (m === 'hex')
          return alpha(
            0.2 + 0.8 * v,
            poly(
              range(7).map((j) => pt(j, z * 0.54, 6, X + z * (0.5 + (y % 2) * 0.5), Y + z * 0.5)),
              'none',
              0,
              C(0),
            ),
          )
        if (m === 'dots') return cir(X + z / 2, Y + z / 2, z * (0.12 + v * 0.34), C(y % 3))
        if (m === 'unitChart')
          return alpha(
            i < 35 + 10 * a(0) ? 1 : 0.22,
            cir(X + z * 0.5, Y + 6, 4, C(2)) + B(X + 7, Y + 12, z - 14, z - 13, 2, 4),
          )
        if (m === 'raster') return v > 0.54 ? B(X, Y * 1.6 - 40, 3, 14, y) : ''
        if (is('corr', 'confusion')) {
          v = x === y ? 1 : m === 'corr' ? a(Math.max(x, y) + Math.min(x, y) * 15) : v * 0.3
          return (
            alpha(0.14 + 0.8 * v, B(X, Y, z - 2, z - 2, x === y ? 0 : 2, 2, Math.round(v * 100) + '%')) +
            (w === 4
              ? words(
                  Math.round(v * 100),
                  X + z / 2,
                  Y + z * 0.6,
                  'middle',
                  x === y ? 'white' : 'var(--fg)',
                  12,
                )
              : '')
          )
        }
        return alpha(
          m === 'waffle' ? 1 : 0.1 + v * 0.9,
          B(
            X,
            Y,
            z - 3,
            z - 3,
            m === 'waffle' && i > 55 + 34 * a(0) ? 'var(--line)' : m === 'waffle' ? 1 : 0,
            3,
          ),
        )
      })
    } else if (is('mosaic', 'mekko')) {
      let x = 10
      svg = D(m === 'mosaic' ? [137, 78, 42, 38] : [29, 48, 62, 75, 81], (w, i) => {
        let l = x
        x += w
        let h = 25 + 80 * a(i)
        return B(l, 10, w - 3, h, i) + B(l, h + 13, w - 3, 131 - h, i + 2)
      })
    } else if (
      is(
        'bullet',
        'mirror',
        'diverge',
        'intervals',
        'gantt',
        'swim',
        'funnel',
        'pyramid',
        'dumbbell',
        'lollipop',
      )
    ) {
      svg = R(6, (i) => {
        let y = 9 + i * 24,
          v = Math.round(36 + 88 * a(i)),
          k = i % 3
        if (is('funnel', 'pyramid')) {
          let l = m === 'funnel' ? 5 - i : i,
            w = 34 + 20 * l,
            b = w + (m === 'funnel' ? -16 : 16)
          return poly(
            [
              [160 - w, y],
              [160 + w, y],
              [160 + b, y + 21],
              [160 - b, y + 21],
            ],
            'none',
            0,
            C(i),
          )
        }
        if (m === 'mirror') return B(158 - v, y, v, 17, 2) + B(162, y, 25 + 105 * a(i + 6), 17, 1)
        if (m === 'diverge')
          return (
            L(160, y - 1, 160, y + 23) + B(a(i + 13) > 0.5 ? 160 : 160 - v, y, v, 17, a(i + 13) > 0.5 ? 1 : 4)
          )
        if (is('gantt', 'swim'))
          return (
            L(10, y + 20, 310, y + 20) +
            B(10 + i * 34, y, 50 + v * 0.5, 15, k) +
            (m === 'swim'
              ? B(112 + i * 34, y, 18, 15, 3)
              : i < 5
                ? pathD(`M${46 + i * 34} ${y + 15}v7`, C(k), 1.6)
                : '')
          )
        if (m === 'bullet')
          return (
            B(10, y, 298, 18, 'var(--line)') +
            B(10, y + 4, v * 2, 10, k) +
            L(190, y - 1, 190, y + 19, 'var(--fg)', 2)
          )
        if (m === 'intervals') return B(v, y, 100 + a(i + 9) * 70, 16, k)
        let l = m === 'lollipop' ? 12 : 25 + 75 * a(i + 7)
        return (
          L(l, y + 9, 150 + v, y + 9, C(k), 2) +
          cir(v + 150, y + 9, 6, C(k)) +
          (m === 'dumbbell' ? cir(l, y + 9, 6, C(3)) : '')
        )
      })
    } else if (is('density', 'violin', 'ridges')) {
      svg =
        grid +
        R(m === 'violin' ? 6 : 4, (i) => {
          let g = range(62).map(
            (j) => Math.exp(-((j - 20 - 20 * a(i)) ** 2) / 120) + 0.6 * Math.exp(-((j - 16) ** 2) / 50),
          )
          let p = g.map((v, j) =>
            m === 'violin'
              ? [32 + i * 51 - v * 14, 8 + j * 2.22]
              : [9 + j * 4.9, (m === 'ridges' ? 55 + i * 29 : 140) - v * (m === 'ridges' ? 36 : 84)],
          )
          if (m === 'violin') p.push(...p.map(([x, y]) => [64 + i * 102 - x, y]).reverse())
          return poly(p, C(i), 1.6, C(i) + '46')
        })
    } else if (is('bump', 'slope', 'parallel', 'trace')) {
      let n = m === 'slope' ? 2 : 7
      svg =
        R(n, (j) => L(22 + (276 * j) / (n - 1), 9, 22 + (276 * j) / (n - 1), 144)) +
        R(m === 'trace' ? 1 : 5, (i) => {
          let p = range(m === 'trace' ? 14 : n).map((j) =>
            m === 'trace'
              ? [22 + 274 * a(j), 12 + 126 * a(j + 21)]
              : [
                  22 + (276 * j) / (n - 1),
                  m === 'bump' ? 15 + 29 * ((i + Math.floor(a(j) * 5)) % 5) : 10 + a(j + i * 10) * 123,
                ],
          )
          return poly(p, C(i), 2) + D(p, (xy) => cir(...xy, m === 'parallel' ? 2 : 4, C(i)))
        })
    } else if (is('ticks', 'wins', 'spark', 'errorbar', 'pareto', 'strip')) {
      let n = m === 'strip' ? 80 : m === 'pareto' ? 12 : 24,
        w = 293 / n
      svg =
        grid +
        R(n, (i) => {
          let x = 13 + w * i,
            y = 89 + 28 * Math.sin(i / 4) - 43 * a(i),
            c = a(i + 1) > 0.46 ? 1 : 4
          if (m === 'ticks')
            return (
              L(x, y - 20, x, y + 20, C(c), 2) +
              L(x - 4, y - 8, x, y - 8, C(c), 2) +
              L(x, y + 9, x + 4, y + 9, C(c), 2)
            )
          if (m === 'errorbar')
            return (
              L(x, y - 12, x, y + 12, C(0), 1.5) +
              L(x - 4, y + 12, x + 4, y + 12, C(0)) +
              L(x - 4, y - 12, x + 4, y - 12, C(0)) +
              cir(x, y, 3.8, C(2))
            )
          if (m === 'strip') return cir(x, 78 + ((i % 3) - 1) * 38 + 18 * a(i), 3, C(i % 3))
          if (m === 'wins') return B(x, c === 1 ? 20 : 79, w - 3, 56, c)
          if (m === 'pareto') y = 24 + 110 * (1 - Math.exp(-i * 0.26)) + (1 - a(i)) * 4
          return B(x, y, w - 3, 141 - y, 0)
        }) +
        (m === 'pareto'
          ? poly(
              range(n).map((j) => [20 + j * w, 140 - 127 * (1 - Math.exp(-j * 0.33))]),
              C(3),
              3,
            )
          : '')
    } else {
      let n = 36
      svg = grid
      let p = range(n).map((i) => [12 + 8.45 * i, 77 - 22 * Math.sin(i * 0.32) - 14 * a(i)])
      if (is('band', 'fan')) {
        let t = p.map(([x, y], i) => [x, y + (m === 'band' ? 21 : 1.04 * i)])
        svg += poly(t.concat(t.map(([x, y], i) => [x, 2 * p[i][1] - y]).reverse()), 'none', 0, C(0) + '38')
      }
      if (m === 'stair')
        p = p.flatMap(([x, y], i) => [
          [x, p[Math.max(0, i - 1)][1]],
          [x, y],
        ])
      if (m === 'control')
        svg +=
          L(9, 43, 311, 43, C(4)) +
          L(9, 107, 311, 107, C(4)) +
          D(p, ([x, y]) => cir(x, y, 2.7, C(y < 43 ? 4 : 0)))
      if (is('stream', 'cumulative', 'horizon', 'cycle'))
        svg += R(4, (j) => {
          let u = p.map(([x, y], i) => [
            x,
            m === 'cycle'
              ? 23 + 32 * j + 12 * Math.sin(i * 0.38 + j) + a(i + j) * 6
              : m === 'horizon'
                ? 139 - (((145 - y) * (j + 1)) % 94)
                : m === 'stream'
                  ? y - 30 + j * (16 + 5 * Math.sin(i / 4))
                  : 141 - (j + 1) * (i * 0.66 + 3 + a(i) * 3),
          ])
          return poly(
            u.concat(
              m === 'cycle'
                ? []
                : m === 'stream'
                  ? u.map(([x, y], i) => [x, y + 16 + 5 * Math.sin(i / 4)]).reverse()
                  : [
                      [308, 141],
                      [12, 141],
                    ],
            ),
            C(j),
            1.7,
            m === 'cycle' ? 'none' : C(j) + (m === 'stream' ? 'b0' : '52'),
          )
        })
      else if (m === 'depth')
        svg += R(2, (j) =>
          poly(
            [
              [160, 142],
              ...range(18).map((i) => [160 + (j ? 1 : -1) * 8.3 * i, 140 - i * 7 - a(i) * 10]),
              [j ? 303 : 17, 142],
            ],
            C(j ? 4 : 1),
            2,
            C(j ? 4 : 1) + '48',
          ),
        )
      else svg += poly(p, C(0), 2.6)
    }
    return vgroup3(tag3(label, tab3('i', ['7 д', '30 д', '90 д'], period)), svgGraph(svg, label, 156))
  }

  const bag3 = {},
    fresh3 = () => ({ i: 0, k: 0, q: 1, x: false, set: [0], vals: {}, items: null })
  const chipBtn3 = (a, t, on = false, ic = '', props = '') =>
    db3(a, t, ic, '', `aria-pressed="${on}" ${props}`)
  const wrap3 = (body, cl = '') => `<div class="frame3 ${cl}">${body}</div>`
  const num3 = (a, b) => `<div class="big3">${a}<small> ${b}</small></div>`
  const bands3 = (vs, sel = 0) =>
    `<div class="bands3">${drawAll(vs, (v, j) => `<i style="flex:${v};background:${tone3(j)};opacity:${j === sel ? 1 : 0.56}"></i>`)}</div>`
  const spark3 = (i, p = 0) =>
    range(16).map((j) => Math.floor(10 + Math.abs(Math.sin(j * 4.73 + 5 * i + 2 * p)) * 61 + j * 1.76))
  const inputKit3 = (s, key, val, label, type = 'text', extra = '') =>
    `<input class="in3" data-val3="${key}" type="${type}" aria-label="${esc(label)}" value="${esc(String(s.vals[key] ?? val))}" ${extra}>`
  const art3 = (ic, j = 0) =>
    `<div class="art3" style="--pig:${tone3(j)}"><i></i><i></i><i></i>${icon(ic)}</div>`
  function recipe3(n, large) {
    const o = products[n],
      s = (bag3[n] ??= fresh3()),
      [m, l, A] = o.recipe
    const view = o.domain
      ? compose3(o, s)
      : o.group === 'charts'
        ? graph3(m, l, s.i)
        : control3(m, l, A, s, n)
    const baseWidget = `<div class="kit3 kind-${m}" data-kit3="${n}" data-large3="${+large}">${view}</div>`
    return o.screen ? screenLayout3(n, baseWidget, large) : baseWidget
  }
  function control3(m, l, A, s, n = '') {
    let { i, k, x, q, set } = s,
      items = s.items ?? A
    const a = A[0] || 'check',
      b = A[1] || '',
      value = A[i] || a,
      txt = (j) => A[j] || '',
      v = +(s.vals.r ?? a),
      r = (t, lab, ic = '', solid = false, dis = false) =>
        db3(t, lab, ic, solid ? 'solid3' : '', dis ? 'disabled' : ''),
      d = (key = 'i', ico = '', arr = A, id = i, notes = []) => field3(key, arr, id, ico, l, notes),
      match = (z) => i === z,
      opts = (f = (v, j) => chipBtn3('i:' + j, v, match(j))) => lane3(drawAll(A, f)),
      pair = (t, side) => line3(small3(t), side),
      multi = () => opts((t, j) => chipBtn3('set:' + j, t, set.includes(j), set.includes(j) ? 'check' : '')),
      caption = () => tag3(l, pill3(value, i)),
      e = (key, val, type = 'text', attr = '') => inputKit3(s, key, val, l, type, attr),
      reg = (val = 40, key = 'r', min = 0, max = 100) => e(key, val, 'range', `min="${min}" max="${max}"`),
      bar = () => meter3(v),
      series = spark3(i, q),
      undo = () => ico3('reset', 'refresh', 'Сбросить'),
      choose = (t, j) =>
        db3(
          'i:' + j,
          sig3(t, j) + '<span>' + t + '</span>' + (i === j ? icon('check') : ''),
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
            ? ['Дизайн · Онлайн', 'Продукт · До 18:00', 'Продажи · Онлайн', 'Разработка']
            : n === 'Select'
              ? ['Общее пространство', 'Доступ по приглашению', 'Личная область']
              : n === 'Combobox'
                ? ['Дизайн', 'Продажи', 'Разработка', 'Продукт']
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
        return vgroup3(
          pair(l, small3(`0${i + 1} / 0${A.length}`)),
          d('i', ic, A, i, desc),
          m === 'person'
            ? vgroup3(
                line3(
                  small3('Загрузка · ' + [62, 88, 22, 47][i] + ' %'),
                  pill3(i === 1 ? 'На встрече' : 'На связи', i === 1 ? 3 : 1),
                ),
                meter3([62, 88, 22, 47][i], 100, i === 1 ? 3 : 1),
              )
            : m === 'search'
              ? small3('Введите часть названия в списке')
              : m === 'menu'
                ? lane3(sig3(value, i), value, r('x', x ? 'Готово' : 'Выбрать', x ? 'check' : 'right', !x))
                : '',
        )
      }
      case 'text':
      case 'toggle':
      case 'fab':
      case 'tile':
      case 'a11y':
        return lane3(
          db3(
            'x',
            m === 'fab' || m === 'a11y' ? '' : x ? 'Готово' : l,
            x ? 'check' : m === 'text' ? '' : a,
            m === 'fab' ? 'solid3 fab3' : m === 'text' ? 'bare3' : m === 'tile' ? 'patch3' : '',
            `title="${l}" aria-label="${l}" aria-pressed="${x}"`,
          ),
          m === 'a11y'
            ? small3(x ? 'Действие выполнено' : 'aria-label · ' + l)
            : m === 'fab'
              ? small3(x ? 'Создано' : l)
              : '',
        )
      case 'busy':
      case 'retry':
        return vgroup3(
          lane3(
            r(
              'busy',
              x ? 'Подождите' : k ? 'Готово' : m === 'retry' ? 'Повторить' : l,
              k ? 'check' : a,
              true,
              x,
            ),
            x ? '<i class="uSpin"></i>' : small3(k ? 'Данные обновлены' : m === 'retry' ? l : ''),
          ),
          x ? '<div class="shimmer3"></div>' : '',
        )
      case 'copy':
        return wrap3(
          line3('<code>' + l + '</code>', r('copy', x ? 'Готово' : 'Копировать', x ? 'check' : 'copy')),
        )
      case 'confirm':
        return k
          ? line3(pill3('Подтверждено', 1), undo())
          : !x
            ? lane3(r('x', l, a))
            : wrap3(
                vgroup3(
                  tag3(l + '?', sig3('', 3, 'warning')),
                  lane3(r('x', 'Отмена'), r('k:1', 'Подтвердить', 'check', true)),
                ),
              )
      case 'qty':
        return line3(
          lane3(sig3('', i, a), '<b>' + l + '</b>'),
          lane3(
            ico3('dec', 'minus', 'Уменьшить', q === 0),
            '<b>' + q + '</b>',
            ico3('inc', 'plus', 'Увеличить', q >= 99),
          ),
        )
      case 'tool':
      case 'rail':
      case 'tiles':
      case 'dock':
        return lane3(
          `<div class="tool3 ${m}3">${drawAll(A, (ic, j) => chipBtn3('i:' + j, '', match(j), ic, `aria-label="${glyphs.items[ic].name}" title="${glyphs.items[ic].name}"`))}</div>`,
          vgroup3(small3(l), '<b>' + glyphs.items[value].name + '</b>'),
        )
      case 'seg':
      case 'views':
      case 'overflow':
      case 'nav':
      case 'trail':
        return vgroup3(
          m === 'overflow'
            ? line3(tab3('i', A.slice(0, 2), i), d('i', 'more'))
            : m === 'seg'
              ? tab3('i', A, i)
              : m === 'nav'
                ? opts()
                : tab3('i', A, i),
          wrap3(
            line3(
              vgroup3(small3(l), '<b>' + value + '</b>'),
              m === 'views'
                ? `<div class="view3 v${i}">${drawAll(range(6), (j) => '<i style="background:' + tone3((j % 2) + i) + '"></i>')}</div>`
                : mini3(series, i, i % 2 ? 'line' : 'bar'),
            ),
          ),
        )
      case 'multi':
        return vgroup3(pair(l, pill3('Выбрано ' + set.length)), multi())
      case 'tokens':
      case 'tags':
        return vgroup3(
          pair(l, undo()),
          lane3(drawAll(items, (t, j) => db3('drop:' + j, esc(t), 'close', 'chipx3'))),
          line3(
            e('tag', '', 'text', 'placeholder="Добавить" maxlength="32"'),
            ico3('add', 'plus', 'Добавить'),
          ),
        )
      case 'team':
        return vgroup3(
          pair(l, pill3(A.length + ' чел.', 1)),
          line3(
            `<div class="team3">${drawAll(A, (t, j) => chipBtn3('i:' + j, sig3(t, j), i === j, '', 'title="' + t + '" aria-label="' + t + '"'))}</div>`,
            '<b>' + value + '</b>',
          ),
        )
      case 'presence':
        return line3(lane3(sig3(l, 1), vgroup3('<b>' + l + '</b>', pill3(value, [1, 4, 3][i]))), d('i'))
      case 'badge':
      case 'dot':
        return lane3(
          db3('x', l + (x ? '' : m === 'badge' ? '<b>12</b>' : '<b class="light3"></b>'), a, 'noti3'),
          x ? small3('Прочитано') : '',
        )
      case 'key':
        return line3(
          l,
          db3(
            'capture',
            x
              ? 'Нажмите клавиши'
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
          m === 'ramp' ? ['#e1e6ff', '#b3c1ff', '#92a1fa', '#6273e1', '#4353bf', '#25327c'][j] : tone3(j),
        )
        return vgroup3(
          pair(l, '<code>' + colors[i] + '</code>'),
          `<div class="swatches3">${drawAll(colors, (hex, j) => db3('i:' + j, match(j) ? icon('check') : '', '', '', `aria-label="${hex}" style="background:${hex}"${i === j ? ' aria-pressed="true"' : ''}`))}</div>`,
        )
      }
      case 'glyph':
        return lane3(
          `<div class="glyph3">${sig3('', i, a) + sig3('', x ? 2 : 1, x ? 'check' : b)}</div>`,
          r('x', l),
        )
      case 'aspect':
      case 'cover':
        return vgroup3(
          `<div class="cover3" style="aspect-ratio:${m === 'cover' ? '2/1' : value.replace('∶', '/')}">${art3(m === 'cover' ? a : 'image', i + +x)}<b>${l}</b></div>`,
          m === 'cover'
            ? line3(small3('Коллекция · 0' + (1 + +x)), r('x', x ? 'Назад' : 'Далее', x ? 'left' : 'right'))
            : tab3('i', A, i),
        )
      case 'quote':
        return wrap3(
          vgroup3(
            `<span class="quote3 ${x ? '' : 'short3'}">${l}</span>`,
            lane3(db3('x', x ? 'Свернуть' : 'Читать дальше', 'chevron-down', 'bare3')),
          ),
        )
      case 'divider':
        return `<div class="div3">${small3(l)}</div>`
      case 'focus':
        return db3('x', x ? 'Фокус здесь' : l, 'enter', 'focus3')
      case 'layers':
        return vgroup3(
          tab3('i', A, i),
          `<div class="plate3" style="box-shadow:0 ${i * 4}px ${i * 9}px #0e214a36">${l} · ${value}</div>`,
        )
      case 'unit':
        return vgroup3(
          small3(l),
          `<label class="unit3">${icon(n === 'CurrencyInput' ? 'wallet' : 'scale')}${e('r', a, 'number', 'min="0" max="9999999" step="1"')}<b>${b}</b></label>`,
        )
      case 'range':
      case 'dial':
      case 'ring':
        return vgroup3(
          line3(
            vgroup3(small3(l), num3(v, b)),
            m === 'range' ? mini3(spark3(v), 0, 'bar') : ring3(v, tone3(v < 40 ? 3 : 1), 74),
          ),
          m === 'range' ? bar() : '',
          reg(a, 'r', n === 'FontInspector' ? 10 : 0, n === 'FontInspector' ? 36 : 100),
          n === 'FontInspector'
            ? '<span style="font-size:' + v + 'px">Аа Бб Вв</span>'
            : n === 'SavingsCalculator'
              ? small3('Экономия ' + v * 10 + ' ₽ из 1 000 ₽')
              : '',
        )
      case 'dual':
        return vgroup3(
          pair(l, pill3(Math.min(v, +(s.vals.j ?? b)) + ' – ' + Math.max(v, +(s.vals.j ?? b)))),
          mini3(series, 2, 'bar'),
          reg(a),
          reg(b, 'j'),
        )
      case 'otp':
        return vgroup3(
          small3(l),
          `<div class="otp3">${drawAll(range(6), (j) => e('o' + j, '', 'text', 'inputmode="numeric" maxlength="1" autocomplete="off" placeholder="·"'))}</div>`,
        )
      case 'keypad':
        return vgroup3(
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
          strength: ['key', 'password', 'Пароль'],
        }[m]
        return vgroup3(
          small3(l),
          `<label class="unit3">${icon(z[0])}${e('text', '', z[1], 'placeholder="' + z[2] + '" required autocomplete="off"')}${ico3('validate', 'right', 'Проверить')}</label>`,
          m === 'strength'
            ? meter3((s.vals.text || '').length, 12, 2)
            : k
              ? pill3(k === 1 ? 'Формат принят' : 'Проверьте значение', k === 1 ? 1 : 4)
              : '',
        )
      }
      case 'picker':
      case 'choice':
        return vgroup3(pair(l, pill3(value, i)), m === 'choice' ? opts(choose) : opts())
      case 'calendar':
        return vgroup3(
          tag3(l, pill3(i + 1 + ' дек', 0)),
          `<div class="dates3">${D3days()}<i></i>${drawAll(range(31), (j) => chipBtn3('i:' + j, j + 1, i === j))}</div>`,
        )
      case 'rate':
      case 'nps':
        return vgroup3(
          pair(l, pill3(m === 'rate' ? i + 1 : i, i < 2 ? 3 : 1)),
          lane3(
            drawAll(range(m === 'rate' ? 5 : 11), (j) =>
              db3(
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
        return vgroup3(
          line3(
            lane3(
              db3(
                'selectAll',
                set.length === A.length ? icon('check') : set.length ? icon('minus') : '',
                '',
                'ck3',
                'role="checkbox" aria-label="Выбрать все" aria-checked="' +
                  (set.length === A.length ? 'true' : set.length ? 'mixed' : 'false') +
                  '"',
              ),
              '<b>' + l + '</b>',
            ),
            small3(set.length + ' / ' + A.length),
          ),
          opts((v, j) => chipBtn3('set:' + j, v, set.includes(j), set.includes(j) ? 'check' : '')),
        )
      case 'hierarchy':
        return vgroup3(
          pair(l, d('i', 'branch')),
          db3('x', a, x ? 'chevron-right' : 'chevron-down', 'root3'),
          x
            ? ''
            : `<div class="twig3">${opts((t, j) => (j ? chipBtn3('i:' + j, t, match(j), 'folder') : ''))}</div>`,
        )
      case 'mention':
      case 'address':
        return vgroup3(
          small3(l),
          d('i', m === 'mention' ? 'user' : 'pin-map'),
          `<label class="unit3"><b>${m === 'mention' ? '@' + value : 'Улица'}</b>${e('text', '', 'text', 'placeholder="' + (m === 'mention' ? 'Сообщение' : 'Название') + '"')}</label>`,
        )
      case 'upload':
        return `<label class="drop3">${icon('upload')}${esc(s.file || l)}<input type="file" data-val3="file"></label>`
      case 'draw':
        return vgroup3(
          pair(l, undo()),
          `<svg class="draw3" viewBox="0 0 300 90" aria-label="Нарисуйте линию">${pathD(s.ink || 'M0 0', 'var(--hiText)', 2)}</svg>`,
        )
      case 'format':
      case 'markdown':
        return vgroup3(
          m === 'format'
            ? opts((t, j) =>
                chipBtn3('set:' + j, ['B', 'I', 'U'][j], set.includes(j), '', 'title="' + t + '"'),
              )
            : small3('Markdown'),
          e('text', l),
          wrap3(
            `<div style="font-weight:${m === 'format' && set.includes(0) ? 700 : 400};font-style:${set.includes(1) ? 'italic' : 'normal'};text-decoration:${set.includes(2) ? 'underline' : 'none'}">${esc(s.vals.text ?? l).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</div>`,
          ),
        )
      case 'repeat':
        return vgroup3(
          tag3(l, ico3('inc', 'plus', 'Добавить строку', q >= 6)),
          drawAll(range(q), (j) => line3(small3('0' + (j + 1)), e('row' + j, ''))),
          q ? lane3(r('dec', 'Убрать последнюю', 'minus')) : '',
        )
      case 'wizard':
      case 'steps':
      case 'path':
      case 'history':
        return vgroup3(
          pair(l, small3(i + 1 + ' / ' + A.length)),
          `<div class="steps3">${drawAll(A, (v, j) => db3('i:' + j, '<i>' + (j < i ? icon('check') : j + 1) + '</i><span>' + v + '</span>', '', '', 'aria-pressed="' + (i >= j) + '"'))}</div>`,
          m === 'wizard' ? e('wizard' + i, '', 'text', 'placeholder="' + value + '"') : '',
          line3(
            ico3('i:' + (i - 1), 'left', 'Назад', !i),
            r(
              'i:' + ((i + 1) % A.length),
              i === A.length - 1 ? 'Сначала' : 'Дальше',
              i === A.length - 1 ? 'refresh' : 'right',
              true,
            ),
          ),
        )
      case 'crumb':
        return vgroup3(
          small3(l),
          lane3(drawAll(A, (t, j) => chipBtn3('i:' + j, t, j === i, j ? 'chevron-right' : 'folder'))),
          line3(sig3('', i, 'folder'), value),
        )
      case 'pager':
        return line3(
          l,
          lane3(
            ico3('dec', 'left', 'Назад', q < 2),
            d(
              'q',
              '',
              range(8).map((j) => String(j + 1)),
              q - 1,
            ),
            small3('из 8'),
            ico3('inc', 'right', 'Далее', q >= 8),
          ),
        )
      case 'feed':
        return vgroup3(
          tag3(l, small3(Math.min(q + 1, A.length) + ' / ' + A.length)),
          drawAll(A.slice(0, q + 1), (t, j) => line3(lane3(sig3(t, j), t), small3('1' + j + ':20'))),
          r(
            q + 1 >= A.length ? 'reset' : 'inc',
            q + 1 >= A.length ? 'Свернуть' : 'Показать ещё',
            q + 1 >= A.length ? 'up' : 'down',
          ),
        )
      case 'undo':
      case 'banner':
      case 'denied':
      case 'stepHint':
        return x
          ? line3(pill3(m === 'undo' ? 'Отменено' : m === 'denied' ? 'Запрос принят' : 'Закрыто', 1), undo())
          : wrap3(
              line3(
                lane3(sig3('', m === 'denied' || a === 'warning' ? 3 : 1, a), '<b>' + l + '</b>'),
                r(
                  'x',
                  m === 'undo' ? 'Отменить' : m === 'denied' ? 'Запросить доступ' : 'Понятно',
                  m === 'undo' ? 'undo' : 'check',
                ),
              ),
            )
      case 'errors':
      case 'loading':
        return vgroup3(
          pair(l, r('x', x ? 'Заново' : m === 'errors' ? 'Исправить' : 'Загрузить')),
          x
            ? wrap3(lane3(sig3('', 1, 'check'), l, pill3('Готово', 1)))
            : m === 'errors'
              ? drawAll(A, (t) => lane3(sig3('', 4, 'error'), t))
              : drawAll(
                  range(n === 'SkeletonCard' ? 2 : 4),
                  (j) => '<div class="shimmer3" style="width:' + (100 - j * 13) + '%"></div>',
                ),
        )
      case 'reorder':
        return vgroup3(
          pair(l, undo()),
          drawAll(items, (t, j) =>
            line3(
              lane3(sig3('', j, 'grip'), t),
              lane3(
                ico3('up:' + j, 'up', 'Вверх', !j),
                ico3('down:' + j, 'down', 'Вниз', j === items.length - 1),
              ),
            ),
          ),
        )
      case 'queue':
      case 'tasks':
        return vgroup3(
          pair(l, small3('Нажмите на строку')),
          drawAll(A, (t, j) => {
            let pct = set.includes(j) ? 100 : [28, 64, 42][j % 3]
            return db3(
              'set:' + j,
              lane3(sig3('', j, pct === 100 ? 'check' : m === 'tasks' ? 'activity' : 'file-add'), t) +
                vgroup3(small3(pct + '%'), meter3(pct, 100, j)),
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
          return vgroup3(
            pair(l, tab3('i', ['1 ч', '24 ч', '7 д'], i)),
            line3(num3(Math.round(v * (1 + 0.1 * i)), b), mini3(series, i)),
          )
        if (m === 'stacks')
          return vgroup3(
            caption(),
            bands3([48, 31, 21], i),
            opts((t, j) => chipBtn3('i:' + j, t + ' · ' + [48, 31, 21][j] + '%', match(j))),
          )
        if (m === 'diff')
          return vgroup3(
            pair(l, small3('Сравнение')),
            opts((t, j) => chipBtn3('i:' + j, t, i === j, j ? 'plus' : 'minus')),
            line3('Версия', pill3(value, 1)),
          )
        if (m === 'sheet')
          return vgroup3(
            pair(l, d('i', 'bar-chart')),
            line3(num3(series.at(-1), 'из 100'), mini3(series, i)),
            meter3(series.at(-1), 100, i),
          )
        return vgroup3(
          pair(l, tab3('i', ['7 д', '30 д'], i)),
          drawAll(A, (t, j) =>
            line3(
              lane3(sig3('', j, 'trend-up'), t),
              mini3(spark3(i, j), j, j ? 'bar' : 'line'),
              '<b>' + spark3(i, j).at(-1) + '</b>',
            ),
          ),
        )
      }
      case 'matrix':
        return vgroup3(
          pair(l, pill3('№ ' + (i + 1), i % 7 === 5 ? 3 : 1)),
          `<div class="mat3">${drawAll(range(18), (j) => db3('i:' + j, String(j + 1).padStart(2, '0'), a, '', `aria-pressed="${i === j}" style="--pig:${tone3(j % 7 === 5 ? 3 : j % 5 === 1 ? 2 : 1)}"`))}</div>`,
        )
      case 'rack':
        return vgroup3(
          pair(l, pill3('U' + (i + 1), i)),
          `<div class="rack3">${drawAll(A, (ic, j) => db3('i:' + j, 'U0' + (j + 1) + '<span></span>' + icon('check'), ic, '', 'aria-pressed="' + (i === j) + '"'))}</div>`,
        )
      case 'gallery':
        return vgroup3(
          pair(l, small3(glyphs.items[value].name)),
          `<div class="pr3">${drawAll(A, (ic, j) => chipBtn3('i:' + j, art3(ic, j), match(j), '', 'aria-label="' + glyphs.items[ic].name + '"'))}</div>`,
        )
      case 'net':
      case 'map':
        return vgroup3(
          pair(l, m === 'map' ? d('i', 'pin-map') : pill3('Узел 0' + (i + 1), i)),
          `<div class="map3 ${m}3d">${svgGraph(
            m === 'map'
              ? pathD('M0 115 Q84 48 204 72T330 14 M110 -10L189 164M-10 26L300 130', 'var(--line)', 9)
              : drawAll(range(5), (j) =>
                  pathD(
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
            'Схема',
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
              chipBtn3(
                'i:' + j,
                '',
                i === j,
                m === 'map' ? 'pin-map' : a,
                `aria-label="${m === 'map' ? A[j] : 'Узел ' + (j + 1)}" style="left:${x / 3.2}%;top:${y / 1.28}%"`,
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
            tone3([0, 5, 4][i]) +
            ',' +
            tone3([2, 1, 3][i]) +
            ');color:white',
          scale: 'height:' + value + 'px',
          ruler: 'gap:' + value + 'px',
        }[m]
        return vgroup3(
          `<div class="geometry3" style="${style}">${m === 'ruler' ? '<i></i><i></i>' : l}</div>`,
          m === 'opacity' ? reg(v) : opts(),
        )
      }
      case 'delta':
        return vgroup3(
          pair(l, tab3('i', ['1 д', '7 д', '30 д'], i)),
          line3(num3(124 + +value, 'шт.'), mini3(series, i), pill3('+' + value + '%', 1)),
        )
      case 'note':
        return vgroup3(
          line3(l, ico3('x', 'help', 'Подсказка')),
          x ? wrap3(a) : '',
          e('val', '', 'text', 'inputmode="numeric"'),
        )
      case 'clear':
      case 'prefix':
      case 'validate':
        return vgroup3(
          pair(l, m === 'validate' ? small3((s.vals.val || '').length + ' / 24') : ''),
          `<label class="unit3">${m === 'prefix' ? a : icon('search')}${e('val', m === 'prefix' ? b : m === 'clear' ? a : '', 'text', 'maxlength="24"')}${ico3('clear', 'close', 'Очистить')}</label>`,
        )
      case 'option':
      case 'options':
        return vgroup3(pair(l, pill3(value, i)), drawAll(A, choose))
      case 'multicombo':
        return vgroup3(
          pair(l, small3(set.length + ' из ' + A.length)),
          d(
            'multiple',
            'search',
            A,
            i,
            A.map((t, j) => (set.includes(j) ? 'Убрать из выбора' : 'Добавить в выбор')),
          ),
          lane3(drawAll(set, (j) => db3('set:' + j, A[j], 'close'))),
        )
      case 'condition':
        return vgroup3(
          pair('Условие', small3('01')),
          condition3(A, i, k, s.vals.amount ?? [150000, 50, 12][i], 0, true),
        )

      default:
        throw Error(n + ' · ' + m)
    }
  }
  function D3days() {
    return ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(small3).join('')
  }

  function put3(root, key = '', pos) {
    const n = root.dataset.kit3,
      tmp = root.ownerDocument.createElement('template')
    tmp.innerHTML = recipe3(n, !!+root.dataset.large3)
    root.replaceChildren(...tmp.content.firstChild.childNodes)
    let el = [...root.querySelectorAll('button,input')].find(
      (e) => e.dataset.ra === key || e.dataset.field3 === key || e.dataset.val3 === key,
    )
    if (el) {
      el.focus({ preventScroll: true })
      if (pos != null && el.setSelectionRange)
        try {
          el.setSelectionRange(pos, pos)
        } catch {}
    }
  }
  function kitDo3(root, cmd, index, inner = false) {
    let n = root.dataset.kit3,
      o = products[n],
      s = bag3[n],
      [m, l, A] = o.recipe,
      [act, t] = cmd.split(':'),
      j = index ?? +t
    if (inner) {
      s = s.inner
      A = s.options
    }
    if (o.domain && !inner) runDomain3(o, s, act, j)
    else
      switch (act) {
        case 'clear':
          s.vals.val = ''
          break
        case 'multiple':
          s.i = j
          s.set = s.set.includes(j) ? s.set.filter((x) => x !== j) : s.set.concat(j)
          break
        case 'i':
        case 'k':
          if (m === 'condition' && act === 'i') delete s.vals.amount
          s[act] = j
          s.x = false
          break
        case 'x':
          s.x = !s.x
          break
        case 'capture':
          s.x = !s.x
          break
        case 'inc':
          s.q++
          break
        case 'dec':
          s.q--
          break
        case 'q':
          s.q = j + 1
          break
        case 'set':
          s.set = s.set.includes(j) ? s.set.filter((x) => x !== j) : [...s.set, j]
          break
        case 'selectAll':
          s.set = s.set.length === A.length ? [] : range(A.length)
          break
        case 'up':
        case 'down': {
          let h = j + (act === 'up' ? -1 : 1),
            list = (s.items ??= A.slice())
          ;[list[h], list[j]] = [list[j], list[h]]
          break
        }
        case 'drop':
          ;(s.items ??= A.slice()).splice(j, 1)
          break
        case 'add': {
          let val = s.vals.tag?.trim(),
            items = (s.items ??= A.slice())
          if (val && !items.includes(val)) items.push(esc(val))
          s.vals.tag = ''
          break
        }
        case 'digit':
          s.pin = t === '×' ? '' : t === '←' ? (s.pin || '').slice(0, -1) : ((s.pin || '') + t).slice(0, 4)
          break
        case 'busy':
          s.k = 0
          s.x = true
          break
        case 'copy': {
          if (!navigator.clipboard) {
            notify('Скопируйте значение вручную', false)
            return
          }
          navigator.clipboard
            .writeText(l)
            .then(() => {
              s.x = true
              put3(root)
            })
            .catch(() => notify('Браузер запретил копирование', false))
          return
        }
        case 'validate': {
          let el = root.querySelector('input')
          s.k =
            el.checkValidity() &&
            (m !== 'ip' ||
              (el.value.split('.').length === 4 &&
                el.value.split('.').every((t) => /^\d{1,3}$/.test(t) && +t < 256))) &&
            (m !== 'phone' || el.value.replace(/\D/g, '').length >= 10)
              ? 1
              : 2
          break
        }
        case 'reset':
          if (inner) bag3[n].inner = null
          else bag3[n] = fresh3()
          break
      }
    put3(root, cmd)
  }
  listen(scope, 'click', (e) => {
    let b = e.target.closest('[data-ra]'),
      root = b?.closest('.kit3')
    if (root) kitDo3(root, b.dataset.ra, null, !!b.closest('.sub3'))
  })
  listen(scope, 'fieldpick', (e) => {
    let b = e.target.closest('.kit3')
    if (b) kitDo3(b, e.detail.key, e.detail.index, !!e.target.closest('.sub3'))
  })
  listen(scope, 'input', (e) => {
    let el = e.target,
      r = el.closest('.kit3'),
      key = el.dataset.val3
    if (!r || !key) return
    let s = bag3[r.dataset.kit3],
      o = products[r.dataset.kit3],
      m = o.recipe[0]
    if (el.closest('.sub3')) s = s.inner
    if (key === 'amount') el.value = el.value.replace(/[^0-9]/g, '')
    s.vals[key] = el.value
    if (m === 'otp') {
      s.vals[key] = el.value = el.value.replace(/\D/g, '')
      if (el.value) el.nextElementSibling?.focus()
      return
    }
    if (key === 'file') {
      s.file = esc(el.files?.[0]?.name ?? '')
      put3(r)
      return
    }
    if (el.type === 'range') {
      let tmp = root.ownerDocument.createElement('template')
      tmp.innerHTML = recipe3(o.name, false)
      let fresh = tmp.content.firstChild
      for (let h of [
        ...r.querySelectorAll('.big3,.meter3,.mini3,.pill3,svg[aria-label$="%"],.mut3,[style^="font-size"]'),
      ]) {
        let at = [
          ...r.querySelectorAll(
            '.big3,.meter3,.mini3,.pill3,svg[aria-label$="%"],.mut3,[style^="font-size"]',
          ),
        ].indexOf(h)
        let v = fresh.querySelectorAll(
          '.big3,.meter3,.mini3,.pill3,svg[aria-label$="%"],.mut3,[style^="font-size"]',
        )[at]
        if (v) h.replaceWith(v.cloneNode(true))
      }
    } else if (['strength', 'markdown', 'format', 'validate'].includes(m) || o.domain)
      put3(r, key, el.selectionStart)
  })
  listen(scope, 'keydown', (e) => {
    let r = e.target.closest('.kit3')
    if (!r) return
    let s = bag3[r.dataset.kit3]
    if (
      e.target.dataset.ra === 'capture' &&
      s.x &&
      !['Tab', 'Alt', 'Shift', 'Meta', 'Control'].includes(e.key)
    ) {
      e.preventDefault()
      s.x = false
      if (e.key !== 'Escape')
        s.keys = [
          e.ctrlKey ? 'Ctrl' : '',
          e.metaKey ? '⌘' : '',
          e.altKey ? 'Alt' : '',
          e.shiftKey ? 'Shift' : '',
          e.key.toUpperCase(),
        ].filter(Boolean)
      put3(r, 'capture')
    }
    if (e.key === 'Enter' && e.target.dataset.val3 === 'tag') kitDo3(r, 'add')
  })
  listen(scope, 'pointerdown', (e) => {
    let c = e.target.closest('.draw3')
    if (!c) return
    let s = bag3[c.closest('.kit3').dataset.kit3]
    c.setPointerCapture(e.pointerId)
    let draw = (ev, t) => {
      let p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(c.getScreenCTM().inverse())
      s.ink = (s.ink || '') + t + p.x.toFixed(1) + ' ' + p.y.toFixed(1)
      c.firstElementChild.setAttribute('d', s.ink)
    }
    draw(e, 'M')
    c.onpointermove = (v) => draw(v, 'L')
    c.onpointerup = c.onpointercancel = () => (c.onpointermove = null)
  })

  function upgradePickers3() {
    for (let native of scope.querySelectorAll('.picker>select:not([data-enhanced])')) {
      if (native.multiple || native.disabled) continue
      const list = [...native.options].map((e) => e.textContent),
        i = native.selectedIndex
      if (i < 0) continue
      let parent = native.parentElement
      parent.classList.add('selectProxy3')
      native.dataset.enhanced = '1'
      native.hidden = true
      const lbl = native.getAttribute('aria-label') || 'Выбор'
      parent.insertAdjacentHTML(
        'beforeend',
        field3('native', list, i, native.dataset.ctrl === 'c-density' ? 'grid' : '', lbl),
      )
      let next = parent.querySelector('[data-field3]')
      next.addEventListener('fieldpick', (e) => {
        e.stopPropagation()
        native.selectedIndex = e.detail.index
        next.dataset.sel3 = e.detail.index
        next.querySelector('.label3').textContent = list[e.detail.index]
        next.setAttribute('aria-label', lbl + ' · ' + list[e.detail.index])
        native.dispatchEvent(new Event('input', { bubbles: true }))
        native.dispatchEvent(new Event('change', { bubbles: true }))
      })
    }
  }
  function screenLayout3(n, body, large) {
    const { screen } = products[n],
      parts = screen.slots
    const renderBlock = (z) => `<div class="module3">${small3(products[z].title)}${recipe3(z, false)}</div>`
    return `<section class="screen3 ${large ? 'fullScreen3' : ''}">${line3(lane3(sig3('', 2, screen.icon), '<b>' + screen.head + '</b>'), small3(screen.sub))}<div class="layout3"><div class="module3">${body}</div>${drawAll(large ? parts : parts.slice(0, 1), renderBlock)}</div>${!large ? `<a class="openTemp3" href="${linkTo('item-' + n)}">Все блоки · 4 ${icon('expand')}</a>` : ''}</section>`
  }
  // Прикладные композиции. Состояние изолировано между экземплярами.
  const seriesD3 = (d) =>
    d.names.map((name, j) => ({
      name,
      v: Math.max(1, Math.round(d.base * [1, 1.42, 0.58][j])),
      p: j,
      owner: j,
      id: d.code.toUpperCase().slice(0, 3) + '–' + (407 + j),
    }))
  const timesD3 = ['09:00', '10:30', '12:00', '14:00', '16:30', '18:00']
  const tw3 = (d, n) => n.toLocaleString('ru-RU') + ' ' + d.unit
  function compose3(o, s) {
    const d = o.domain,
      [m] = o.recipe,
      { i, k, x, set } = s,
      rows = seriesD3(d),
      r = rows[i],
      text = (v) => tw3(d, v),
      stage = (v) => pill3(d.stages[v], [2, 3, 1][v]),
      row = (z) => line3(lane3(sig3('', z.p, d.ic), z.name), '<b>' + text(z.v) + '</b>'),
      stat = (z) =>
        line3(
          vgroup3(small3(d.measure), num3(z.v, d.unit)),
          mini3(spark3(z.v, k), z.p, k === 1 ? 'bar' : 'line'),
        ),
      sel = field3(
        'i',
        d.names,
        i,
        d.ic,
        d.name,
        rows.map((z) => z.id + ' · ' + d.stages[z.p]),
      ),
      chips = tab3('i', d.names, i),
      head = tag3(d.name, small3(r.id)),
      pick = () => line3(sel, stage(r.p)),
      next = () => ico3('next', 'right', 'Следующий'),
      pr = () => line3(ico3('prev', 'left', 'Предыдущий'), small3(i + 1 + ' / 3'), next()),
      clicker = db3('x', x ? 'Вернуть' : d.verb, x ? 'undo' : 'check', x ? '' : 'solid3'),
      data = spark3(r.v, k),
      mark = () => pill3(x ? 'Готово' : 'Черновик', x ? 1 : 2),
      z = (j) => chipBtn3('i:' + j, d.names[j], j === i),
      val = Math.max(0, Number(s.vals.sum ?? d.base)),
      input = () =>
        `<label class="unit3">${inputKit3(s, 'sum', d.base, d.measure, 'number', 'min="0" max="9999999" step="1"')}<b>${d.unit}</b></label>`,
      chosen = rows.filter((v) => set.includes(v.p)),
      total = chosen.reduce((a, b) => a + b.v, 0),
      weight = Math.round((100 * r.v) / Math.max(...rows.map((y) => y.v))),
      keys = (key, icon) => field3(key, people3, s.person ?? 1, icon, 'Ответственный')
    switch (m) {
      case 'finder':
        return vgroup3(head, sel, wrap3(row(r) + meter3(weight)))
      case 'identity':
        return vgroup3(
          line3(lane3(sig3('', i, d.ic), vgroup3('<b>' + r.name + '</b>', small3(r.id))), stage(r.p)),
          stat(r),
          pr(),
        )
      case 'facet':
        return vgroup3(head, tab3('i', d.stages, i), row(r), meter3(weight, 100, i))
      case 'action':
        return vgroup3(pick(), wrap3(line3(mark(), clicker)))
      case 'assign':
        return vgroup3(
          pick(),
          line3(small3('Ответственный'), keys('person', 'user')),
          line3(sig3(people3[s.person ?? 1], s.person ?? 1), people3[s.person ?? 1], clicker),
        )
      case 'metric':
        return vgroup3(pick(), stat(r), tab3('k', ['Сутки', 'Неделя', 'Месяц'], k))
      case 'unit':
        return vgroup3(
          head,
          line3(small3(d.measure), input()),
          line3(
            small3('От базового значения'),
            pill3((val > d.base ? '+' : '') + (val - d.base) + ' ' + d.unit, val > d.base ? 3 : 1),
          ),
          meter3(val, d.base * 2),
        )
      case 'limit':
        return vgroup3(
          pairD3('Порог · ' + d.measure, input()),
          drawAll(rows, (t) =>
            line3(
              t.name,
              meter3(t.v, Math.max(1, val), t.v > val ? 4 : 1),
              pill3(text(t.v), t.v > val ? 4 : 1),
            ),
          ),
        )
      case 'filter': {
        let filtered = rows.filter((t) => (k ? t.v <= val : t.v >= val))
        return vgroup3(
          tag3(d.measure, pill3(filtered.length + ' из 3')),
          lane3(field3('k', ['Не меньше', 'Не больше'], k, 'filter', 'Условие'), input()),
          drawAll(filtered, row) || db3('reset', 'Сбросить', 'refresh'),
        )
      }
      case 'bulk':
      case 'sum':
        return vgroup3(
          tag3(m === 'bulk' ? 'Выбрано ' + set.length : d.measure, pill3(text(total))),
          drawAll(rows, (y) =>
            line3(
              lane3(ck3('set:' + y.p, set.includes(y.p), y.name), y.name),
              m === 'sum' ? meter3(y.v, d.base * 2, y.p) : stage(x && set.includes(y.p) ? 2 : y.p),
            ),
          ),
          m === 'sum'
            ? bands3(
                rows.map((z) => (set.includes(z.p) ? z.v : 0)),
                i,
              )
            : db3('x', x ? 'Отменить' : d.verb, x ? 'undo' : 'check', 'solid3', set.length ? '' : 'disabled'),
        )
      case 'rank':
        return vgroup3(
          tag3(d.measure, ico3('x', 'sort', 'Порядок')),
          drawAll(
            rows.slice().sort((a, b) => (a.v - b.v) * (x ? 1 : -1)),
            (r, j) =>
              vgroup3(
                line3(lane3(small3('0' + (j + 1)), r.name), '<b>' + text(r.v) + '</b>'),
                meter3(r.v, d.base * 1.5, r.p),
              ),
          ),
        )
      case 'split':
        return vgroup3(
          pairD3(d.measure, pill3(Math.round((r.v / rows.reduce((t, y) => t + y.v, 0)) * 100) + '%', i)),
          bands3(
            rows.map((y) => y.v),
            i,
          ),
          lane3(drawAll(range(3), z)),
          row(r),
        )
      case 'compare':
        return vgroup3(
          head,
          line3(sel, field3('k', d.names, s.k2 ?? 1, 'compare', 'Сравнить')),
          stat(r),
          stat(rows[s.k2 ?? 1]),
          small3('Разница · ' + text(Math.abs(r.v - rows[s.k2 ?? 1].v))),
        )
      case 'relation':
        return vgroup3(
          pick(),
          line3(
            vgroup3(sig3('', i, d.ic), r.name),
            icon('right'),
            vgroup3(sig3('', (i + 1) % 3, 'branch'), rows[(i + 1) % 3].name),
          ),
          wrap3(line3(small3('Связь · ' + people3[i]), next())),
        )
      case 'trend':
        return vgroup3(
          sel,
          graph3(['band', 'spark', 'control'][k], d.measure, k, r.v),
          tab3('k', ['Прогноз', 'Частота', 'Границы'], k),
        )
      case 'log':
        return vgroup3(
          chips,
          drawAll(d.stages.slice(0, i + 1), (stage, j) =>
            line3(lane3(sig3('', j, 'event'), stage), small3(people3[j] + ' · ' + timesD3[j])),
          ),
          pr(),
        )
      case 'audit':
        return vgroup3(
          pick(),
          line3(
            wrap3(small3('Было') + num3(r.v, d.unit)),
            icon('right'),
            wrap3(small3('Станет') + num3(x ? r.v : r.v + 1, d.unit)),
          ),
          line3(mark(), db3('x', x ? 'Вернуть' : 'Отклонить правку', x ? 'redo' : 'undo')),
        )
      case 'forecast':
        return vgroup3(
          pick(),
          line3(
            small3('Периоды'),
            lane3(ico3('dec', 'minus', 'Меньше', s.q < 2), s.q, ico3('inc', 'plus', 'Больше', s.q >= 12)),
          ),
          line3(
            num3(r.v * s.q, d.unit),
            mini3(
              range(12).map((j) => (j + 1) * r.v * (j < s.q ? 1 : 0.2)),
              i,
              'bar',
            ),
          ),
        )
      case 'report':
        return vgroup3(
          line3(small3('Сводка'), tab3('k', ['Этап', 'Значение'], k)),
          drawAll(rows, (t) => line3(lane3(sig3('', t.p, d.ic), t.name), k ? text(t.v) : stage(t.p))),
          db3('export', 'Сохранить JSON', 'download'),
        )
      case 'quality':
        return vgroup3(
          pairD3('Проверено ' + set.length + ' из 3', ring3(Math.round((set.length * 100) / 3), tone3(1))),
          drawAll(rows, (t) =>
            line3(
              lane3(ck3('set:' + t.p, set.includes(t.p), t.name), t.name),
              pill3(set.includes(t.p) ? 'Проверено' : 'Ожидает', set.includes(t.p) ? 1 : 3),
            ),
          ),
        )
      case 'plan':
        return vgroup3(
          pick(),
          line3(small3('Время'), field3('k', timesD3, k, 'clock', 'Начало')),
          wrap3(line3(lane3(sig3('', i, 'calendar'), timesD3[k]), x ? pill3('В плане', 1) : clicker)),
          x ? db3('x', 'Снять', 'undo') : '',
        )
      case 'matrix':
        return vgroup3(
          head,
          `<div class="dmat3"><i></i>${d.stages.map(small3).join('')}${drawAll(rows, (y) => '<b>' + y.name + '</b>' + drawAll(range(3), (j) => chipBtn3('cell:' + (y.p * 3 + j), '', i === y.p && k === j, y.p === j ? 'check' : 'minus', 'aria-label="' + y.name + ' · ' + d.stages[j] + '"')))}</div>`,
          line3(r.name, stage(k)),
        )
      case 'handoff':
        return vgroup3(
          sel,
          line3(lane3(sig3(people3[i], i), icon('right'), sig3(people3[(i + 1) % 3], (i + 1) % 3)), clicker),
          wrap3(line3(small3('Владелец'), people3[(i + +x) % 3])),
        )
      default:
        return special3(o, s, rows, r, pick)
    }
  }
  const pairD3 = (s, t) => line3(small3(s), t)
  function special3(o, s, rows, r, pick) {
    const d = o.domain,
      { i, k, x } = s,
      m = o.recipe[0],
      arr = d.stages,
      sub = +m.slice(-1),
      v = r.v,
      measure = d.measure,
      src = d.names,
      step = (type, arr) => tab3(type, arr, k),
      power = () => db3('x', x ? 'Вернуть' : d.verb, x ? 'undo' : 'check', 'solid3')
    let presets = {
      slots: [
        ['picker', 'Время', timesD3],
        ['calendar', 'Декабрь 2026', []],
        ['multi', 'Повтор', ['Пн', 'Ср', 'Пт', 'Сб']],
        ['history', 'Загрузка', timesD3.map((t) => t.slice(0, 2))],
        ['map', 'Помещение', ['Зал 1', 'Зал 2', 'Зал 3']],
        ['qty', 'Число мест', ['users']],
      ],
      delivery: [
        ['map', 'Маршрут', arr],
        ['path', 'Путь', arr],
        ['matrix', 'Место', ['parcel']],
        ['choice', 'Приоритет', ['Обычно', 'Срочно']],
        ['reorder', 'Остановки', arr],
        ['qty', 'Места', ['parcel']],
      ],
      flow: [
        ['path', 'Переход', arr],
        ['reorder', 'Очередь', src],
        ['history', 'Срок', ['Пн', 'Вт', 'Ср', 'Чт', 'Пт']],
        ['choice', 'Приоритет', ['P1', 'P2', 'P3']],
        ['team', 'Команда', people3],
        ['wizard', 'Мастер', arr],
      ],
      review: [
        ['diff', measure, [tw3(d, v), tw3(d, v + 1)]],
        ['tri', 'Проверка', ['Номер', 'Содержание', 'Срок']],
        ['mention', 'Правки', people3],
        ['confirm', d.verb, ['approval']],
        ['format', 'Заметка', ['Жирный', 'Курсив', 'Линия']],
        ['person', 'Эксперт', people3],
      ],
      quota: [
        ['qty', 'Пакеты', [d.ic]],
        ['range', 'Доля', ['50', '%']],
        ['dual', 'Границы', ['10', '80']],
        ['stacks', 'Структура', src],
        ['dial', 'Лимит', ['65', '%']],
        ['choice', 'Действие', ['Запрос', 'Резерв', 'Выдача']],
      ],
      watch: [
        ['matrix', 'Карта', [d.ic]],
        ['dial', 'Порог', ['46', '%']],
        ['scan', measure, [String(v), d.unit]],
        ['history', 'Замер', ['09', '10', '11', '12', '13']],
        ['multi', 'Сигналы', ['SMS', 'Чат', 'Почта']],
        ['net', 'Связи', [d.ic]],
      ],
    }
    const inner = presets[d.type][sub],
      innerState = (s.inner ??= fresh3())
    innerState.options = inner[2]
    return vgroup3(
      pick(),
      `<div class="sub3">${control3(...inner, innerState, o.name)}</div>`,
      line3(
        small3(d.name),
        `<a class="bt3 bare3" href="${linkTo('item-' + d.code + 'Scene')}">${icon('expand')}Сценарий</a>`,
      ),
    )
  }
  function runDomain3(o, s, act, j) {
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
          seriesD3(d).map((t) => ({
            name: t.name,
            ...(s.k ? { [d.measure]: tw3(d, t.v) } : { stage: d.stages[t.p] }),
          })),
        ),
        d.code + '.json',
      )
    else if (act === 'reset') bag3[o.name] = fresh3()
  }

  function initScene3(d) {
    const rows = seriesD3(d)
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
  function scene3(d, s) {
    const { ix: i, rows, sel: k, done } = s,
      r = rows[i],
      val = (v) => tw3(d, v),
      status = (y) => pill3(d.stages[y.p], [2, 3, 1][y.p]),
      rest = s.cap - s.assigned.reduce((a, b) => a + b, 0),
      stats = statL(
        cell(d.name, r.name, r.id, d.ic),
        cell(d.measure, val(r.v), people3[i], 'user'),
        cell(
          d.type === 'quota' ? 'Свободно' : 'Этап',
          d.type === 'quota' ? val(rest) : d.stages[r.p],
          s.track.length + ' изм.',
          'clock',
        ),
      ),
      pick = boxL(
        'Объекты',
        vgroup3(
          ...rows.map((t, j) =>
            pressL('obj:' + j, line3(lane3(sig3('', j, d.ic), t.name), status(t)), i === j, 'btnobj3'),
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
    const update = (cmd, v, lo, hi) =>
      lane3(
        act(cmd + ':-1', '', 'minus', 'plain tiny', v <= lo, 'aria-label="Уменьшить"'),
        '<b>' + val(v) + '</b>',
        act(cmd + ':1', '', 'plus', 'plain tiny', v >= hi, 'aria-label="Увеличить"'),
      )
    if (d.type === 'slots') {
      content =
        tag3('Время начала', small3('16 декабря · МСК')) +
        `<div class="slots3">${drawAll(timesD3, (t, j) => pressL('slot:' + j, vgroup3('<b>' + t + '</b>', small3(s.busy.includes(j) ? 'Занято' : 'Свободно')), j === k, 'btnobj3'))}</div>`
      blocked = s.busy.includes(k)
      desc = blocked
        ? 'Это время занято. Выберите другой слот.'
        : 'Начало в ' + timesD3[k] + (s.busy[i] >= 0 ? ' · перенос с ' + timesD3[s.busy[i]] : '')
    } else if (d.type === 'review') {
      content =
        line3(
          num3(r.v, d.unit),
          icon('right'),
          num3(r.v + 1, d.unit),
          ring3(Math.round((check.length * 100) / 3)),
        ) +
        vgroup3(
          ...['Сверены реквизиты', 'Проверено значение «' + d.measure + '»', 'Приложения на месте'].map(
            (t, j) =>
              pressL(
                'tick3:' + j,
                lane3(icon(check.includes(j) ? 'success' : 'pending'), t),
                check.includes(j),
                'btnobj3',
                'aria-disabled="' + current + '"',
              ),
          ),
        )
      blocked = current || check.length !== 3
      desc = current
        ? 'Проверка завершена'
        : check.length === 3
          ? 'Можно согласовать'
          : 'Осталось проверить · ' + (3 - check.length)
    } else if (d.type === 'watch') {
      content =
        pairD3('Порог сигнала', update('cut', s.cut, 1, d.base * 3)) +
        `<div class="graphBox3">${signal3(r, s.cut, d)}</div>`
      blocked = current || r.v <= s.cut
      desc = current
        ? 'Сигнал обработан'
        : r.v <= s.cut
          ? 'В пределах порога'
          : 'Превышение на ' + val(r.v - s.cut)
    } else if (d.type === 'quota') {
      content =
        vgroup3(
          ...rows.map((t, j) =>
            vgroup3(pairD3(t.name, '<b>' + val(s.assigned[j]) + '</b>'), meter3(s.assigned[j], s.cap, j)),
          ),
        ) +
        pairD3('Добавить', update('unit', s.unit, 1, s.cap + 1)) +
        tabsL('amount', ['1', 'Половина', 'Весь остаток', 'Сверх лимита'], s.sel)
      blocked = s.unit > rest
      desc = blocked ? 'Недостаточно. Остаток ' + val(rest) : 'После выдачи останется ' + val(rest - s.unit)
    } else if (d.type === 'flow') {
      content = `<div class="flowboard3">${drawAll(d.stages, (t, j) => wrap3(vgroup3(pill3(t, j), drawAll(rows, (t, b) => (t.p === j ? pressL('obj:' + b, vgroup3(sig3('', b, d.ic), t.name, small3(people3[b])), i === b, 'btnobj3') : '')) || small3('Пока пусто'))))}</div>`
      blocked = p === 2
      desc = blocked ? 'Этапы завершены' : 'Следующий этап · ' + d.stages[p + 1]
    } else {
      content =
        svgGraph(
          pathD('M30 90C130 -80 150 190 288 42', 'var(--line)', 9) +
            pathD(
              ['M30 90L30 90', 'M30 90C80 5 130 58 154 78', 'M30 90C130 -80 150 190 288 42'][p],
              tone3(1),
              5,
            ) +
            [
              [30, 90],
              [154, 78],
              [288, 42],
            ]
              .map(
                ([x, y], j) =>
                  cir(x, y, 13, j <= p ? tone3(1) : 'var(--line)') +
                  words(j + 1, x, y + 4, 'middle', j <= p ? 'white' : 'var(--fg)'),
              )
              .join(''),
          'Маршрут',
        ) + line3(...d.stages.map((t, j) => pill3(t, j <= p ? 1 : 2)))
      blocked = p === 2
      desc = blocked ? 'Маршрут завершён' : 'Далее · ' + d.stages[p + 1]
    }
    return `<div class="suite3">${stats}<div class="work3">${pick}${boxL(r.name, vgroup3(content, line3(small3(desc), act('perform', cta, 'check', '', blocked))), status(r))}</div>${boxL('Последние изменения', s.track.length ? vgroup3(...s.track.slice(0, 4).map((text, j) => line3(lane3(sig3('', 1, 'check'), text), small3('№ ' + (s.track.length - j))))) : small3('Пока без изменений'), act('revert3', 'Отменить', 'undo', 'plain', !s.hist.length))}</div>`
  }
  function signal3(r, cut, d) {
    let vs = spark3(r.v).map((v, j) => (j === 15 ? r.v : Math.round(((v + 45) * r.v) / 115))),
      h = 112 / Math.max(...vs, cut, 1),
      p = vs.map((v, j) => [14 + j * 19, 129 - h * v])
    return svgGraph(
      pathD('M12 ' + (129 - cut * h) + 'h294', tone3(3), 1.6, 'none', 'stroke-dasharray="4 5"') +
        pathD('M' + p.join(' L'), tone3(0), 2.6) +
        drawAll(p, ([x, y], j) => cir(x, y, 3, vs[j] > cut ? tone3(4) : tone3(0))) +
        words(tw3(d, cut), 310, 122 - cut * h, 'end'),
      d.measure,
      148,
    )
  }
  function apply3(d, s, a, v) {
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
        msg = timesD3[k]
        break
      case 'review':
        if (s.done[i] || s.checks[i].length < 3) return
        s.done[i] = true
        r.v++
        break
      case 'watch':
        if (s.done[i] || r.v <= s.cut) return
        s.done[i] = true
        msg = tw3(d, r.v)
        break
      case 'quota':
        if (s.unit < 1 || s.unit > rest) return
        s.assigned[i] += s.unit
        msg = '+' + tw3(d, s.unit)
        break
      default:
        if (r.p === 2) return
    }
    r.p = ['flow', 'delivery'].includes(d.type) ? r.p + 1 : 2
    s.hist.push(prev)
    s.track.unshift(r.name + ' · ' + d.stages[r.p] + (msg ? ' · ' + msg : ''))
  }
  for (let n of [name]) {
    const d = products[n].story
    if (!d) continue
    factories[n] = () => initScene3(d)
    renderers[n] = (s) => scene3(d, s)
    labActions[n] = (s, a, v) => apply3(d, s, a, v)
  }

  const initial = props.initialState ? safeState(props.initialState) : {}
  if (props.rows && new Set(props.rows.map((row) => row.id)).size !== props.rows.length)
    throw new Error('Grid records require unique identifiers')
  const isScene = descriptor.group === 'scenarios'
  if (isScene) {
    labs[name] = Object.assign(factories[name](), initial)
  } else if (descriptor.recipe) {
    bag3[name] = Object.assign(fresh3(), initial)
  } else if (descriptor.group === 'data') {
    recPool3[name] = Object.assign(state3(name), initial)
  }
  function renderResults() {
    content.innerHTML = isScene
      ? '<div class="labRoot" id="labRoot" data-id="' + name + '">' + renderers[name](labs[name]) + '</div>'
      : live(name, true)
    initializeControls()
  }
  function readState() {
    if (name === 'PromoCode') return { ...couponState }
    if (name === 'LeadForm') return { ...leadState }
    const state = structuredClone(labs[name] ?? bag3[name] ?? recPool3[name] ?? initial)
    if (recPool3[name]) {
      state.selectedIds = state.sel.map((index) => props.rows?.[index]?.id).filter((id) => id !== undefined)
      state.activeId = props.rows?.[state.id]?.id
    }
    return state
  }

  listen(scope, 'click', (event) => {
    const target = event.target.closest('button, a, [data-ra], [data-lab], [data-act]')
    if (!target) return
    const action = target.dataset.act ?? target.dataset.ra ?? target.dataset.lab ?? target.dataset.local
    if (action) events.current.onAction?.(action)
    if (target.matches('a[href^="#"]')) {
      event.preventDefault()
      events.current.onNavigate?.(target.getAttribute('href').slice(1))
    }
    events.current.onChange?.(readState())
  })
  for (const type of ['change', 'input', 'fieldpick', 'submit']) {
    listen(scope, type, () => events.current.onChange?.(readState()))
  }
  renderResults()
  return {
    readState,
    dispose() {
      controller.abort()
      for (const timer of timers) window.clearTimeout(timer)
      root.replaceChildren()
    },
  }
}
